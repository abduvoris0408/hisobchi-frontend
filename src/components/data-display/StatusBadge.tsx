import React from 'react';
import { Badge, Tag } from 'antd';
import { CrownOutlined } from '@ant-design/icons';

// ── User status ───────────────────────────────────────────────────────────────
export const ActiveBadge: React.FC<{ isActive: boolean }> = ({ isActive }) => (
  <Badge
    status={isActive ? 'success' : 'error'}
    text={isActive ? 'Faol' : 'Bloklangan'}
  />
);

// ── Role tag ─────────────────────────────────────────────────────────────────
export const RoleTag: React.FC<{ role: 'USER' | 'ADMIN' }> = ({ role }) => (
  <Tag
    color={role === 'ADMIN' ? 'gold' : 'blue'}
    style={{ fontWeight: 600, borderRadius: 6 }}
  >
    {role === 'ADMIN' ? (
      <>
        <CrownOutlined style={{ marginRight: 4 }} />
        Admin
      </>
    ) : (
      'User'
    )}
  </Tag>
);

// ── Telegram status ───────────────────────────────────────────────────────────
export const TelegramTag: React.FC<{ connected: boolean }> = ({ connected }) => (
  <Tag color={connected ? 'cyan' : 'default'} style={{ borderRadius: 6 }}>
    {connected ? '✓ Ulangan' : "Yo'q"}
  </Tag>
);

// ── Transaction type tag ──────────────────────────────────────────────────────
export const TxTypeTag: React.FC<{ type: 'INCOME' | 'EXPENSE' }> = ({ type }) => (
  <Tag color={type === 'INCOME' ? 'success' : 'error'} style={{ borderRadius: 6 }}>
    {type === 'INCOME' ? '↑ Daromad' : '↓ Xarajat'}
  </Tag>
);

// ── Source tag ────────────────────────────────────────────────────────────────
export const SourceTag: React.FC<{ source: string }> = ({ source }) => {
  const map: Record<string, string> = {
    APP: '📱 Ilova',
    TELEGRAM: '🤖 Bot',
    WEB: '🌐 Web',
  };
  return (
    <Tag style={{ borderRadius: 6 }}>{map[source] || source}</Tag>
  );
};
