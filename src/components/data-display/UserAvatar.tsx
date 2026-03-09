import React from 'react';
import { Avatar, Typography, theme } from 'antd';

const { Text } = Typography;

interface UserAvatarProps {
  name?: string | null;
  phone?: string;
  avatarUrl?: string | null;
  size?: number;
  showInfo?: boolean;
  subtitle?: string;
}

const UserAvatar: React.FC<UserAvatarProps> = ({
  name,
  phone,
  avatarUrl,
  size = 36,
  showInfo = false,
  subtitle,
}) => {
  const { token } = theme.useToken();

  const initial = name?.[0]?.toUpperCase() || phone?.[4] || '?';

  const avatar = (
    <Avatar
      src={avatarUrl}
      size={size}
      style={{
        background: `linear-gradient(135deg, ${token.colorPrimary}, ${token.colorPrimaryActive})`,
        fontWeight: 700,
        fontSize: size * 0.4,
        flexShrink: 0,
      }}
    >
      {initial}
    </Avatar>
  );

  if (!showInfo) return avatar;

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      {avatar}
      <div style={{ minWidth: 0 }}>
        <Text strong style={{ fontSize: 13, display: 'block' }} ellipsis>
          {name || '—'}
        </Text>
        <Text type="secondary" style={{ fontSize: 12 }}>
          {subtitle || phone}
        </Text>
      </div>
    </div>
  );
};

export default UserAvatar;
