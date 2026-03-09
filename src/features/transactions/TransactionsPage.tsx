import React, { useState } from 'react';
import { Button, Select, DatePicker, Row, Col, theme } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { FilterOutlined } from '@ant-design/icons';
import dayjs, { type Dayjs } from 'dayjs';

import { useGetTransactionsQuery } from './transactionsApi';
import { useGetCategoriesQuery } from '../categories/categoriesApi';
import PageHeader from '@/components/common/PageHeader';
import AppTable from '@/components/ui/AppTable';
import AppCard from '@/components/ui/AppCard';
import AmountText from '@/components/data-display/AmountText';
import { TxTypeTag, SourceTag } from '@/components/data-display/StatusBadge';
import type { Transaction, TransactionType } from '@/types';
import { formatDate } from '@/lib/utils';

const { RangePicker } = DatePicker;

const TransactionsPage: React.FC = () => {
  const { token } = theme.useToken();
  const [page, setPage] = useState(1);
  const [type, setType] = useState<TransactionType | undefined>();
  const [categoryId, setCategoryId] = useState<string | undefined>();
  const [dateRange, setDateRange] = useState<[Dayjs | null, Dayjs | null] | null>(null);

  const { data, isLoading, isFetching, refetch } = useGetTransactionsQuery({
    page, limit: 20, type, categoryId,
    startDate: dateRange?.[0]?.toISOString(),
    endDate: dateRange?.[1]?.toISOString(),
  });

  const { data: categories } = useGetCategoriesQuery();

  const handleReset = () => {
    setType(undefined);
    setCategoryId(undefined);
    setDateRange(null);
    setPage(1);
  };

  const columns: ColumnsType<Transaction> = [
    {
      title: 'Kategoriya',
      key: 'category',
      render: (_, r) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: r.category.color + '22',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 18, flexShrink: 0,
          }}>
            {r.category.emoji}
          </div>
          <div>
            <div style={{ fontWeight: 600, fontSize: 13 }}>{r.category.nameUz}</div>
            {r.note && <div style={{ fontSize: 12, color: token.colorTextSecondary }}>{r.note}</div>}
          </div>
        </div>
      ),
    },
    {
      title: 'Tur',
      dataIndex: 'type',
      width: 120,
      render: (t: TransactionType) => <TxTypeTag type={t} />,
    },
    {
      title: 'Summa',
      dataIndex: 'amount',
      width: 180,
      align: 'right',
      render: (amount: string, r) => (
        <AmountText amount={amount} type={r.type} showSign bold size={15} />
      ),
      sorter: (a, b) => Number(a.amount) - Number(b.amount),
    },
    {
      title: 'Manba',
      dataIndex: 'source',
      width: 110,
      render: (s: string) => <SourceTag source={s} />,
    },
    {
      title: 'Sana',
      dataIndex: 'date',
      width: 130,
      render: (date: string) => (
        <span style={{ color: token.colorTextSecondary, fontSize: 13 }}>
          {formatDate(date, 'DD.MM.YYYY')}
        </span>
      ),
      sorter: (a, b) => dayjs(a.date).unix() - dayjs(b.date).unix(),
      defaultSortOrder: 'descend',
    },
  ];

  const filters = (
    <Row gutter={8} align="middle" wrap>
      <Col>
        <Select
          placeholder="Tur"
          style={{ width: 130 }}
          allowClear
          value={type}
          onChange={(v) => { setType(v); setPage(1); }}
          options={[
            { label: '↑ Daromad', value: 'INCOME' },
            { label: '↓ Xarajat', value: 'EXPENSE' },
          ]}
        />
      </Col>
      <Col>
        <Select
          placeholder="Kategoriya"
          style={{ width: 180 }}
          allowClear
          value={categoryId}
          onChange={(v) => { setCategoryId(v); setPage(1); }}
          showSearch
          filterOption={(inp, opt) =>
            String(opt?.label || '').toLowerCase().includes(inp.toLowerCase())
          }
          options={categories?.map((c) => ({
            label: `${c.emoji} ${c.nameUz}`,
            value: c.id,
          }))}
        />
      </Col>
      <Col>
        <RangePicker
          value={dateRange}
          onChange={(v) => { setDateRange(v); setPage(1); }}
          format="DD.MM.YYYY"
        />
      </Col>
      <Col>
        <Button icon={<FilterOutlined />} onClick={handleReset}>
          Tozalash
        </Button>
      </Col>
    </Row>
  );

  return (
    <div>
      <PageHeader
        title="Tranzaksiyalar"
        subtitle={`Jami ${data?.meta?.total ?? 0} ta tranzaksiya`}
        breadcrumbs={[{ label: 'Tranzaksiyalar' }]}
      />

      <AppCard>
        <AppTable<Transaction>
          dataSource={data?.data || []}
          columns={columns}
          rowKey="id"
          loading={isLoading || isFetching}
          total={data?.meta?.total}
          page={page}
          onPageChange={(p) => setPage(p)}
          toolbarLeft={filters}
          onRefresh={refetch}
        />
      </AppCard>
    </div>
  );
};

export default TransactionsPage;
