import React from 'react';
import { Typography, Skeleton, theme } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons';
import AppCard from '../ui/AppCard';

const { Text } = Typography;

interface StatCardProps {
  title: string;
  value: React.ReactNode;
  icon?: React.ReactNode;
  iconColor?: string;
  change?: number;
  changeLabel?: string;
  loading?: boolean;
  footer?: React.ReactNode;
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon,
  iconColor = '#1677ff',
  change,
  changeLabel,
  loading = false,
  footer,
}) => {
  const { token } = theme.useToken();
  const isPositive = change !== undefined && change >= 0;

  if (loading) {
    return (
      <AppCard>
        <Skeleton active paragraph={{ rows: 2 }} title={false} />
      </AppCard>
    );
  }

  return (
    <AppCard>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <Text
            type="secondary"
            style={{ fontSize: 13, fontWeight: 500, display: 'block', marginBottom: 8 }}
          >
            {title}
          </Text>

          <div
            style={{
              fontSize: 26,
              fontWeight: 700,
              color: token.colorText,
              lineHeight: 1.2,
              letterSpacing: -0.5,
              marginBottom: change !== undefined ? 10 : 0,
            }}
          >
            {value}
          </div>

          {change !== undefined && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 3,
                  fontSize: 12,
                  fontWeight: 600,
                  color: isPositive ? token.colorSuccess : token.colorError,
                  background: isPositive ? `${token.colorSuccess}15` : `${token.colorError}15`,
                  padding: '2px 6px',
                  borderRadius: 20,
                }}
              >
                {isPositive ? <ArrowUpOutlined style={{ fontSize: 10 }} /> : <ArrowDownOutlined style={{ fontSize: 10 }} />}
                {Math.abs(change)}%
              </span>
              {changeLabel && (
                <Text type="secondary" style={{ fontSize: 12 }}>{changeLabel}</Text>
              )}
            </div>
          )}
        </div>

        {icon && (
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 12,
              background: `${iconColor}18`,
              border: `1px solid ${iconColor}30`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              color: iconColor,
              fontSize: 22,
            }}
          >
            {icon}
          </div>
        )}
      </div>

      {footer && (
        <div style={{ marginTop: 14, paddingTop: 14, borderTop: `1px solid ${token.colorBorderSecondary}` }}>
          {footer}
        </div>
      )}
    </AppCard>
  );
};

export default StatCard;
