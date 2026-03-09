import React from 'react';
import { Typography, theme } from 'antd';
import { ResponsiveContainer } from 'recharts';
import AppCard from '../ui/AppCard';

const { Text } = Typography;

interface ChartCardProps {
  title: string;
  extra?: React.ReactNode;
  height?: number;
  loading?: boolean;
  children: React.ReactNode;
}

const ChartCard: React.FC<ChartCardProps> = ({
  title,
  extra,
  height = 280,
  loading = false,
  children,
}) => {
  const { token } = theme.useToken();

  return (
    <AppCard loading={loading} skeletonRows={6}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 20,
        }}
      >
        <Text strong style={{ fontSize: 15 }}>{title}</Text>
        {extra}
      </div>
      <ResponsiveContainer width="100%" height={height}>
        {children as React.ReactElement}
      </ResponsiveContainer>
    </AppCard>
  );
};

// ── Reusable chart theme hook ─────────────────────────────────────────────────
export const useChartTheme = () => {
  const { token } = theme.useToken();
  return {
    gridColor: token.colorBorderSecondary,
    textColor: token.colorTextSecondary,
    tooltipBg: token.colorBgElevated,
    tooltipBorder: token.colorBorderSecondary,
  };
};

// ── Custom Tooltip ────────────────────────────────────────────────────────────
export const ChartTooltip = ({
  active,
  payload,
  label,
  formatter,
}: {
  active?: boolean;
  payload?: any[];
  label?: string;
  formatter?: (val: number) => string;
}) => {
  const { token } = theme.useToken();

  if (!active || !payload?.length) return null;

  return (
    <div
      style={{
        background: token.colorBgElevated,
        border: `1px solid ${token.colorBorderSecondary}`,
        borderRadius: token.borderRadius,
        padding: '8px 12px',
        boxShadow: token.boxShadow,
        fontSize: 13,
      }}
    >
      {label && (
        <p style={{ margin: '0 0 6px', fontWeight: 600, color: token.colorText }}>
          {label}
        </p>
      )}
      {payload.map((entry: any, i: number) => (
        <p key={i} style={{ margin: '2px 0', color: entry.color }}>
          <span style={{ color: token.colorTextSecondary }}>{entry.name}: </span>
          <strong>{formatter ? formatter(entry.value) : entry.value}</strong>
        </p>
      ))}
    </div>
  );
};

export default ChartCard;
