import React, { useState } from 'react';
import { Row, Col, Select, Typography } from 'antd';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  PieChart, Pie, Cell, LineChart, Line, Legend,
} from 'recharts';
import dayjs from 'dayjs';

import {
  useGetMonthlySummaryQuery, useGetCategoryAnalysisQuery,
  useGetDailyExpensesQuery, useGetMonthlyTrendQuery,
} from './analyticsApi';
import PageHeader from '@/components/common/PageHeader';
import StatCard from '@/components/common/StatCard';
import ChartCard, { ChartTooltip, useChartTheme } from '@/components/charts/ChartCard';
import { formatCurrency, formatCompact } from '@/lib/utils';

const { Text } = Typography;

const MONTHS = Array.from({ length: 12 }, (_, i) => ({
  label: dayjs().month(i).format('MMMM'),
  value: i + 1,
}));
const YEARS = [2023, 2024, 2025, 2026].map((y) => ({ label: String(y), value: y }));

const AnalyticsPage: React.FC = () => {
  const [month, setMonth] = useState(dayjs().month() + 1);
  const [year, setYear] = useState(dayjs().year());
  const chart = useChartTheme();

  const { data: summary, isLoading: sumLoading } = useGetMonthlySummaryQuery({ month, year });
  const { data: catData } = useGetCategoryAnalysisQuery({ month, year, type: 'EXPENSE' });
  const { data: dailyData } = useGetDailyExpensesQuery({ month, year });
  const { data: trendData } = useGetMonthlyTrendQuery();

  const pieData = catData?.data?.map((i) => ({
    name: `${i.emoji} ${i.categoryName}`,
    value: i.amount,
    color: i.color,
    percentage: i.percentage,
  })) || [];

  const dailyChart = dailyData?.data?.map((i) => ({ kun: `${i.day}`, xarajat: i.amount })) || [];
  const trendChart = trendData?.data?.map((i) => ({
    oy: `${i.month}/${String(i.year).slice(2)}`,
    Daromad: i.totalIncome,
    Xarajat: i.totalExpense,
    Balans: i.balance,
  })) || [];

  const monthSelector = (
    <div style={{ display: 'flex', gap: 8 }}>
      <Select value={month} onChange={setMonth} options={MONTHS} style={{ width: 120 }} />
      <Select value={year} onChange={setYear} options={YEARS} style={{ width: 90 }} />
    </div>
  );

  return (
    <div>
      <PageHeader
        title="Analitika"
        subtitle="Moliyaviy ko'rsatkichlar va grafiklar"
        breadcrumbs={[{ label: 'Analitika' }]}
        extra={monthSelector}
      />

      {/* Summary stats */}
      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        {[
          { title: 'Daromad', value: formatCurrency(summary?.totalIncome ?? 0), color: '#52c41a' },
          { title: 'Xarajat', value: formatCurrency(summary?.totalExpense ?? 0), color: '#ff4d4f' },
          { title: 'Balans', value: formatCurrency(summary?.balance ?? 0), color: '#1677ff' },
          { title: "Jamg'arma", value: `${summary?.savingsRate ?? 0}%`, color: '#722ed1' },
        ].map((item) => (
          <Col xs={12} md={6} key={item.title}>
            <StatCard
              title={item.title}
              value={<span style={{ color: item.color }}>{item.value}</span>}
              loading={sumLoading}
            />
          </Col>
        ))}
      </Row>

      <Row gutter={[16, 16]} style={{ marginBottom: 16 }}>
        {/* Daily bar */}
        <Col xs={24} lg={14}>
          <ChartCard title="Kunlik xarajatlar">
            <BarChart data={dailyChart} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={chart.gridColor} />
              <XAxis dataKey="kun" tick={{ fontSize: 11, fill: chart.textColor }} tickLine={false} axisLine={false} />
              <YAxis tickFormatter={formatCompact} tick={{ fontSize: 11, fill: chart.textColor }} tickLine={false} axisLine={false} width={50} />
              <Tooltip content={<ChartTooltip formatter={formatCurrency} />} />
              <Bar dataKey="xarajat" fill="#ff4d4f" radius={[4, 4, 0, 0]} name="Xarajat" />
            </BarChart>
          </ChartCard>
        </Col>

        {/* Category pie */}
        <Col xs={24} lg={10}>
          <ChartCard title="Kategoriya bo'yicha xarajat" height={200}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={2} dataKey="value">
                {pieData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<ChartTooltip formatter={formatCurrency} />} />
            </PieChart>
          </ChartCard>
          {/* Legend */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px 14px', marginTop: 12, paddingLeft: 4 }}>
            {pieData.slice(0, 6).map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <div style={{ width: 9, height: 9, borderRadius: '50%', background: item.color }} />
                <Text style={{ fontSize: 12 }}>{item.name} ({item.percentage}%)</Text>
              </div>
            ))}
          </div>
        </Col>
      </Row>

      {/* Trend */}
      <ChartCard title="So'nggi 6 oylik trend">
        <LineChart data={trendChart} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={chart.gridColor} />
          <XAxis dataKey="oy" tick={{ fontSize: 12, fill: chart.textColor }} tickLine={false} axisLine={false} />
          <YAxis tickFormatter={formatCompact} tick={{ fontSize: 12, fill: chart.textColor }} tickLine={false} axisLine={false} width={55} />
          <Tooltip content={<ChartTooltip formatter={formatCurrency} />} />
          <Legend />
          <Line type="monotone" dataKey="Daromad" stroke="#52c41a" strokeWidth={2.5} dot={false} />
          <Line type="monotone" dataKey="Xarajat" stroke="#ff4d4f" strokeWidth={2.5} dot={false} />
          <Line type="monotone" dataKey="Balans" stroke="#1677ff" strokeWidth={2} strokeDasharray="5 5" dot={false} />
        </LineChart>
      </ChartCard>
    </div>
  );
};

export default AnalyticsPage;
