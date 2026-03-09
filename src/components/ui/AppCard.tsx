import React from 'react';
import { Card, Skeleton, theme } from 'antd';
import type { CardProps } from 'antd';

interface AppCardProps extends CardProps {
  loading?: boolean;
  skeletonRows?: number;
  noPadding?: boolean;
}

const AppCard: React.FC<AppCardProps> = ({
  loading = false,
  skeletonRows = 4,
  noPadding = false,
  children,
  styles: cardStyles,
  style,
  ...rest
}) => {
  const { token } = theme.useToken();

  return (
    <Card
      {...rest}
      style={{
        borderRadius: 12,
        border: `1px solid ${token.colorBorderSecondary}`,
        boxShadow: token.colorBgContainer === '#ffffff'
          ? '0 1px 3px rgba(0,0,0,0.06)'
          : 'none',
        ...style,
      }}
      styles={{
        body: {
          padding: noPadding ? 0 : 24,
          ...cardStyles?.body,
        },
        ...cardStyles,
      }}
    >
      {loading ? <Skeleton active paragraph={{ rows: skeletonRows }} /> : children}
    </Card>
  );
};

export default AppCard;
