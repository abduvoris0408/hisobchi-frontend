import React from 'react';
import { Typography, Breadcrumb } from 'antd';
import { HomeOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  extra?: React.ReactNode;
  breadcrumbs?: { label: string; href?: string }[];
}

const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle, extra, breadcrumbs }) => (
  <div style={{ marginBottom: 24 }}>
    {breadcrumbs && (
      <Breadcrumb
        style={{ marginBottom: 6 }}
        items={[
          { href: '/', title: <HomeOutlined /> },
          ...breadcrumbs.map((b) => ({ href: b.href, title: b.label })),
        ]}
      />
    )}
    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
      <div>
        <Title level={4} style={{ margin: 0, fontWeight: 700, letterSpacing: -0.3 }}>
          {title}
        </Title>
        {subtitle && (
          <Text type="secondary" style={{ fontSize: 13, marginTop: 2, display: 'block' }}>
            {subtitle}
          </Text>
        )}
      </div>
      {extra && <div style={{ flexShrink: 0 }}>{extra}</div>}
    </div>
  </div>
);

export default PageHeader;
