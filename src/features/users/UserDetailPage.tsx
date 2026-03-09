import React from 'react';
import { Row, Col, Typography, Button, Statistic, Descriptions, Space, App } from 'antd';
import {
  ArrowLeftOutlined, StopOutlined, CheckCircleOutlined,
  CrownOutlined, PhoneOutlined, GlobalOutlined,
} from '@ant-design/icons';
import { useParams, useNavigate } from 'react-router-dom';

import { useGetUserDetailQuery, useBlockUserMutation, useUnblockUserMutation, useChangeRoleMutation } from '../dashboard/adminApi';
import PageHeader from '@/components/common/PageHeader';
import AppCard from '@/components/ui/AppCard';
import UserAvatar from '@/components/data-display/UserAvatar';
import { ActiveBadge, RoleTag, TelegramTag } from '@/components/data-display/StatusBadge';
import useAppConfirm from '@/components/ui/useAppConfirm';
import { formatDate, formatCurrency } from '@/lib/utils';

const { Text, Title } = Typography;

const UserDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { message } = App.useApp();
  const { confirm } = useAppConfirm();

  const { data: user, isLoading } = useGetUserDetailQuery(id!);
  const [blockUser] = useBlockUserMutation();
  const [unblockUser] = useUnblockUserMutation();
  const [changeRole] = useChangeRoleMutation();

  if (!user && !isLoading) return <div>Foydalanuvchi topilmadi</div>;

  return (
    <div>
      <PageHeader
        title="Foydalanuvchi tafsiloti"
        breadcrumbs={[{ label: 'Foydalanuvchilar', href: '/users' }, { label: user?.name || user?.phone || '...' }]}
        extra={
          <Button icon={<ArrowLeftOutlined />} onClick={() => navigate('/users')}>
            Orqaga
          </Button>
        }
      />

      <Row gutter={[16, 16]}>
        {/* Profile card */}
        <Col xs={24} md={8}>
          <AppCard loading={isLoading}>
            <div style={{ textAlign: 'center', paddingBottom: 8 }}>
              <UserAvatar
                name={user?.name}
                phone={user?.phone}
                avatarUrl={user?.avatarUrl}
                size={72}
              />
              <Title level={4} style={{ marginTop: 14, marginBottom: 2 }}>
                {user?.name || '—'}
              </Title>
              <Text type="secondary">{user?.phone}</Text>

              <div style={{ marginTop: 12, display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap' }}>
                {user && <RoleTag role={user.role} />}
                {user && <ActiveBadge isActive={user.isActive} />}
                {user && <TelegramTag connected={!!user.telegramId} />}
              </div>

              <div style={{ marginTop: 20 }}>
                <Space direction="vertical" style={{ width: '100%' }} size={8}>
                  {user?.isActive ? (
                    <Button
                      danger block icon={<StopOutlined />}
                      onClick={() =>
                        confirm({
                          title: 'Foydalanuvchini bloklash?',
                          content: 'Refresh token ham bekor qilinadi.',
                          okText: 'Bloklash',
                          danger: true,
                          onOk: async () => {
                            await blockUser(user!.id).unwrap();
                            message.success('Bloklandi');
                          },
                        })
                      }
                    >
                      Bloklash
                    </Button>
                  ) : (
                    <Button
                      type="primary" block icon={<CheckCircleOutlined />}
                      onClick={async () => {
                        await unblockUser(user!.id).unwrap();
                        message.success('Blok olib tashlandi');
                      }}
                    >
                      Blokni ochish
                    </Button>
                  )}
                  <Button
                    block icon={<CrownOutlined />}
                    onClick={() =>
                      confirm({
                        title: `Rolni ${user?.role === 'ADMIN' ? 'USER' : 'ADMIN'} ga o'zgartirish?`,
                        onOk: async () => {
                          const newRole = user?.role === 'ADMIN' ? 'USER' : 'ADMIN';
                          await changeRole({ id: user!.id, role: newRole }).unwrap();
                          message.success(`Rol ${newRole} ga o'zgartirildi`);
                        },
                      })
                    }
                  >
                    {user?.role === 'ADMIN' ? "User ga o'tkazish" : 'Admin qilish'}
                  </Button>
                </Space>
              </div>
            </div>
          </AppCard>
        </Col>

        {/* Stats + Info */}
        <Col xs={24} md={16}>
          <Row gutter={[12, 12]} style={{ marginBottom: 12 }}>
            {[
              { title: 'Tranzaksiyalar', value: user?._count?.transactions ?? 0 },
              { title: 'Byudjetlar', value: user?._count?.budgets ?? 0 },
              { title: 'Jami summa', value: formatCurrency(Number(user?.stats?._sum?.amount || 0)) },
            ].map((s) => (
              <Col xs={8} key={s.title}>
                <AppCard loading={isLoading}>
                  <Statistic title={s.title} value={s.value} valueStyle={{ fontSize: 18 }} />
                </AppCard>
              </Col>
            ))}
          </Row>

          <AppCard title="Ma'lumotlar" loading={isLoading}>
            <Descriptions column={1} labelStyle={{ width: 160, color: 'inherit', opacity: 0.6 }}>
              <Descriptions.Item label={<><PhoneOutlined /> Telefon</>}>{user?.phone}</Descriptions.Item>
              <Descriptions.Item label="Ism">{user?.name || '—'}</Descriptions.Item>
              <Descriptions.Item label={<><GlobalOutlined /> Til</>}>{user?.language}</Descriptions.Item>
              <Descriptions.Item label="Valyuta">{user?.currency}</Descriptions.Item>
              <Descriptions.Item label="Telegram ID">{user?.telegramId || '—'}</Descriptions.Item>
              <Descriptions.Item label="Ro'yxat sanasi">
                {user?.createdAt ? formatDate(user.createdAt, 'DD.MM.YYYY HH:mm') : '—'}
              </Descriptions.Item>
            </Descriptions>
          </AppCard>
        </Col>
      </Row>
    </div>
  );
};

export default UserDetailPage;
