import React, { useState } from 'react';
import { Button, Tooltip, App, theme } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { EyeOutlined, StopOutlined, CheckCircleOutlined, CrownOutlined, SendOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

import { useGetUsersQuery, useBlockUserMutation, useUnblockUserMutation, useChangeRoleMutation } from '../dashboard/adminApi';
import PageHeader from '@/components/common/PageHeader';
import AppTable from '@/components/ui/AppTable';
import AppCard from '@/components/ui/AppCard';
import ActionMenu from '@/components/ui/ActionMenu';
import UserAvatar from '@/components/data-display/UserAvatar';
import { ActiveBadge, RoleTag, TelegramTag } from '@/components/data-display/StatusBadge';
import useAppConfirm from '@/components/ui/useAppConfirm';
import type { User } from '@/types';
import { formatDate, fromNow } from '@/lib/utils';
import type { RootState } from '@/store';

const UsersPage: React.FC = () => {
  const navigate = useNavigate();
  const { message } = App.useApp();
  const { confirm } = useAppConfirm();
  const currentUser = useSelector((s: RootState) => s.auth.user);
  const { token } = theme.useToken();

  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const { data, isLoading, isFetching, refetch } = useGetUsersQuery({ page, limit: 20, search });
  const [blockUser] = useBlockUserMutation();
  const [unblockUser] = useUnblockUserMutation();
  const [changeRole] = useChangeRoleMutation();

  const handleBlock = (user: User) =>
    confirm({
      title: `${user.name || user.phone} ni bloklash?`,
      content: 'Foydalanuvchi tizimga kira olmaydi.',
      okText: 'Bloklash',
      danger: true,
      onOk: async () => {
        await blockUser(user.id).unwrap();
        message.success('Foydalanuvchi bloklandi');
      },
    });

  const handleUnblock = async (user: User) => {
    await unblockUser(user.id).unwrap();
    message.success('Blok olib tashlandi');
  };

  const handleRoleChange = (user: User) =>
    confirm({
      title: `Rolni ${user.role === 'ADMIN' ? 'USER' : 'ADMIN'} ga o'zgartirish?`,
      onOk: async () => {
        const newRole = user.role === 'ADMIN' ? 'USER' : 'ADMIN';
        await changeRole({ id: user.id, role: newRole }).unwrap();
        message.success(`Rol ${newRole} ga o'zgartirildi`);
      },
    });

  const columns: ColumnsType<User> = [
    {
      title: 'Foydalanuvchi',
      key: 'user',
      render: (_, r) => (
        <UserAvatar name={r.name} phone={r.phone} avatarUrl={r.avatarUrl} showInfo />
      ),
    },
    {
      title: 'Rol',
      dataIndex: 'role',
      width: 100,
      render: (role: 'USER' | 'ADMIN') => <RoleTag role={role} />,
    },
    {
      title: 'Holat',
      dataIndex: 'isActive',
      width: 120,
      render: (v: boolean) => <ActiveBadge isActive={v} />,
    },
    {
      title: 'Tranzaksiyalar',
      key: 'tx',
      width: 130,
      render: (_, r) => `${r._count?.transactions ?? 0} ta`,
    },
    {
      title: 'Telegram',
      dataIndex: 'telegramId',
      width: 120,
      render: (id: string | null) => <TelegramTag connected={!!id} />,
    },
    {
      title: "Ro'yxat sanasi",
      dataIndex: 'createdAt',
      width: 140,
      render: (date: string) => (
        <Tooltip title={formatDate(date, 'DD.MM.YYYY HH:mm')}>
          <span style={{ color: token.colorTextSecondary, fontSize: 13 }}>{fromNow(date)}</span>
        </Tooltip>
      ),
    },
    {
      title: '',
      key: 'actions',
      width: 50,
      render: (_, record) => {
        const isSelf = record.id === currentUser?.id;
        return (
          <ActionMenu
            items={[
              {
                key: 'view',
                icon: <EyeOutlined />,
                label: 'Tafsilot',
                onClick: () => navigate(`/users/${record.id}`),
              },
              { type: 'divider' },
              record.isActive
                ? {
                    key: 'block',
                    icon: <StopOutlined />,
                    label: 'Bloklash',
                    danger: true,
                    disabled: isSelf,
                    onClick: () => handleBlock(record),
                  }
                : {
                    key: 'unblock',
                    icon: <CheckCircleOutlined />,
                    label: 'Blokni ochish',
                    disabled: isSelf,
                    onClick: () => handleUnblock(record),
                  },
              { type: 'divider' },
              {
                key: 'role',
                icon: <CrownOutlined />,
                label: record.role === 'ADMIN' ? "User ga o'tkazish" : 'Admin qilish',
                disabled: isSelf,
                onClick: () => handleRoleChange(record),
              },
            ]}
          />
        );
      },
    },
  ];

  return (
    <div>
      <PageHeader
        title="Foydalanuvchilar"
        subtitle={`Jami ${data?.meta?.total ?? 0} ta foydalanuvchi`}
        breadcrumbs={[{ label: 'Foydalanuvchilar' }]}
        extra={
          <Button type="primary" icon={<SendOutlined />} onClick={() => navigate('/broadcast')}>
            Xabar yuborish
          </Button>
        }
      />

      <AppCard>
        <AppTable<User>
          dataSource={data?.data || []}
          columns={columns}
          rowKey="id"
          loading={isLoading || isFetching}
          total={data?.meta?.total}
          page={page}
          onPageChange={(p) => setPage(p)}
          searchPlaceholder="Telefon yoki ism bo'yicha..."
          searchValue={search}
          onSearch={(v) => { setSearch(v); setPage(1); }}
          onSearchClear={() => { setSearch(''); setPage(1); }}
          onRefresh={refetch}
          rowClassName={(r: User) => (!r.isActive ? 'row-inactive' : '')}
        />
      </AppCard>
    </div>
  );
};

export default UsersPage;
