import React from 'react';
import { Typography, theme } from 'antd';
import { formatCurrency } from '@/lib/utils';

const { Text } = Typography;

interface AmountTextProps {
  amount: number | string;
  type?: 'INCOME' | 'EXPENSE' | 'NEUTRAL';
  showSign?: boolean;
  size?: number;
  bold?: boolean;
  currency?: string;
}

const AmountText: React.FC<AmountTextProps> = ({
  amount,
  type = 'NEUTRAL',
  showSign = false,
  size = 14,
  bold = false,
  currency = 'UZS',
}) => {
  const { token } = theme.useToken();

  const color =
    type === 'INCOME'
      ? token.colorSuccess
      : type === 'EXPENSE'
      ? token.colorError
      : token.colorText;

  const sign = showSign ? (type === 'INCOME' ? '+' : type === 'EXPENSE' ? '−' : '') : '';

  return (
    <Text
      style={{
        color,
        fontSize: size,
        fontWeight: bold ? 700 : 500,
        fontVariantNumeric: 'tabular-nums',
      }}
    >
      {sign} {formatCurrency(Number(amount), currency)}
    </Text>
  );
};

export default AmountText;
