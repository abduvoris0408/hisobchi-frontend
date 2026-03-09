import React from 'react';
import { Row, Col, Typography } from 'antd';
import {
  UserOutlined, SwapOutlined, RiseOutlined, TeamOutlined,
  FallOutlined, WalletOutlined, CalendarOutlined, SendOutlined,
} from '@ant-design/icons';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
} from 'recharts';
import dayjs from 'dayjs';

import { useGetDashboardStatsQuery, useGetUserGrowthQuery } from './adminApi';
import StatCard from '@/components/common/StatCard';
import PageHeader from '@/components/common/PageHeader';
import ChartCard, { ChartTooltip, useChartTheme } from '@/components/charts/ChartCard';
import { formatCompact, formatCurrency } from '@/lib/utils';

const { Text } = Typography;

const DashboardPage: React.FC = () => {
  const { data: stats, isLoading } = useGetDashboardStatsQuery();
  const { data: growthData, isLoading: growthLoading } = useGetUserGrowthQuery();
  const chart = useChartTheme();

  const chartData = growthData?.data?.map((item) => ({
    date: dayjs(item.date).format('DD MMM'),
    'Yangi': item.newUsers,
  })) || [];

  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle="Tizim umumiy ko'rinishi va statistikalar"
        breadcrumbs={[{ label: 'Dashboard' }]}
      />

      {/* Row 1 — User stats */}
      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={24} sm={12} xl={6}>
          <StatCard
            title="Jami foydalanuvchilar"
            value={formatCompact(stats?.users.total ?? 0)}
            icon={<UserOutlined />}
            iconColor="#1677ff"
            loading={isLoading}
          />
        </Col>
        <Col xs={24} sm={12} xl={6}>
          <StatCard
            title="Faol foydalanuvchilar"
            value={formatCompact(stats?.users.active ?? 0)}
            icon={<TeamOutlined />}
            iconColor="#52c41a"
            loading={isLoading}
          />
        </Col>
        <Col xs={24} sm={12} xl={6}>
          <StatCard
            title="Bugungi yangilar"
            value={stats?.users.newToday ?? 0}
            icon={<CalendarOutlined />}
            iconColor="#fa8c16"
            loading={isLoading}
          />
        </Col>
        <Col xs={24} sm={12} xl={6}>
          <StatCard
            title="Telegram foydalanuvchilar"
            value={formatCompact(stats?.users.telegram ?? 0)}
            icon={<SendOutlined />}
            iconColor="#13c2c2"
            loading={isLoading}
          />
        </Col>
      </Row>

      {/* Row 2 — Transaction stats */}
      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        <Col xs={24} sm={12} xl={6}>
          <StatCard
            title="Jami tranzaksiyalar"
            value={formatCompact(stats?.transactions.total ?? 0)}
            icon={<SwapOutlined />}
            iconColor="#722ed1"
            loading={isLoading}
          />
        </Col>
        <Col xs={24} sm={12} xl={6}>
          <StatCard
            title="Oylik tranzaksiyalar"
            value={formatCompact(stats?.transactions.thisMonth ?? 0)}
            icon={<WalletOutlined />}
            iconColor="#eb2f96"
            loading={isLoading}
          />
        </Col>
        <Col xs={24} sm={12} xl={6}>
          <StatCard
            title="Oylik daromad"
            value={formatCurrency(stats?.transactions.totalIncome ?? 0)}
            icon={<RiseOutlined />}
            iconColor="#52c41a"
            loading={isLoading}
          />
        </Col>
        <Col xs={24} sm={12} xl={6}>
          <StatCard
            title="Oylik xarajat"
            value={formatCurrency(stats?.transactions.totalExpense ?? 0)}
            icon={<FallOutlined />}
            iconColor="#ff4d4f"
            loading={isLoading}
          />
        </Col>
      </Row>

      {/* Row 3 — Chart */}
      <ChartCard
        title="So'nggi 30 kunlik foydalanuvchi o'sishi"
        loading={growthLoading}
        extra={
          <Text type="secondary" style={{ fontSize: 12 }}>
            {dayjs().subtract(30, 'day').format('DD MMM')} – {dayjs().format('DD MMM YYYY')}
          </Text>
        }
      >
        <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="userGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#1677ff" stopOpacity={0.2} />
              <stop offset="95%" stopColor="#1677ff" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={chart.gridColor} />
          <XAxis dataKey="date" tick={{ fontSize: 12, fill: chart.textColor }} tickLine={false} axisLine={false} />
          <YAxis tick={{ fontSize: 12, fill: chart.textColor }} tickLine={false} axisLine={false} width={36} />
          <ChartTooltip />
          <Area
            type="monotone"
            dataKey="Yangi"
            stroke="#1677ff"
            strokeWidth={2.5}
            fill="url(#userGrad)"
            dot={false}
            activeDot={{ r: 5, strokeWidth: 0 }}
          />
        </AreaChart>
      </ChartCard>
    </div>
  );
};

export default DashboardPage;
