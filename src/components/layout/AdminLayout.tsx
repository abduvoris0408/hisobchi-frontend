import React, { useState } from 'react';
import { Layout, Menu, Avatar, Typography, Badge, Dropdown, theme } from 'antd';
import {
  DashboardOutlined, UserOutlined, SwapOutlined, BarChartOutlined,
  AppstoreOutlined, BellOutlined, LogoutOutlined, MenuFoldOutlined,
  MenuUnfoldOutlined, SettingOutlined, RiseOutlined,
} from '@ant-design/icons';
import { useNavigate, useLocation, Outlet } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import type { RootState } from '@/store';
import { logout } from '@/features/auth/authSlice';
import ThemeToggle from '@/components/ui/ThemeToggle';
import UserAvatar from '@/components/data-display/UserAvatar';

const { Sider, Content, Header } = Layout;
const { Text } = Typography;

const NAV_ITEMS = [
  { key: '/',             icon: <DashboardOutlined />, label: 'Dashboard' },
  { key: '/users',        icon: <UserOutlined />,      label: 'Foydalanuvchilar' },
  { key: '/transactions', icon: <SwapOutlined />,      label: 'Tranzaksiyalar' },
  { key: '/analytics',    icon: <BarChartOutlined />,  label: 'Analitika' },
  { key: '/categories',   icon: <AppstoreOutlined />,  label: 'Kategoriyalar' },
  { key: '/broadcast',    icon: <BellOutlined />,      label: 'Xabar yuborish' },
];

const AdminLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const user = useSelector((s: RootState) => s.auth.user);
  const { token } = theme.useToken();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const userMenuItems = [
    { key: 'profile', icon: <SettingOutlined />, label: 'Sozlamalar' },
    { type: 'divider' as const },
    { key: 'logout', icon: <LogoutOutlined />, label: 'Chiqish', danger: true, onClick: handleLogout },
  ];

  const selectedKey =
    NAV_ITEMS.find((i) => i.key !== '/' && location.pathname.startsWith(i.key))?.key ||
    (location.pathname === '/' ? '/' : '/');

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider
        collapsible
        collapsed={collapsed}
        trigger={null}
        width={240}
        style={{
          background: token.colorBgContainer,
          borderRight: `1px solid ${token.colorBorderSecondary}`,
          position: 'fixed',
          left: 0, top: 0, bottom: 0,
          overflow: 'auto',
          zIndex: 100,
        }}
      >
        {/* Logo */}
        <div style={{
          height: 64,
          display: 'flex',
          alignItems: 'center',
          padding: '0 16px',
          borderBottom: `1px solid ${token.colorBorderSecondary}`,
          gap: 10,
        }}>
          <div style={{
            width: 34, height: 34, borderRadius: 10,
            background: 'linear-gradient(135deg, #1677ff 0%, #0958d9 100%)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0, boxShadow: '0 4px 12px rgba(22,119,255,0.35)',
          }}>
            <RiseOutlined style={{ color: '#fff', fontSize: 17 }} />
          </div>
          {!collapsed && (
            <Text strong style={{ fontSize: 15, letterSpacing: -0.3 }}>
              Hisobchi
            </Text>
          )}
        </div>

        {/* Nav */}
        <div style={{ padding: collapsed ? '12px 0' : '12px 0' }}>
          {!collapsed && (
            <Text type="secondary" style={{
              fontSize: 10, fontWeight: 700, letterSpacing: 1,
              padding: '4px 20px', display: 'block', textTransform: 'uppercase',
            }}>
              Boshqaruv
            </Text>
          )}
          <Menu
            mode="inline"
            selectedKeys={[selectedKey]}
            items={NAV_ITEMS.map((item) => ({
              key: item.key,
              icon: item.icon,
              label: item.label,
              onClick: () => navigate(item.key),
            }))}
            style={{ border: 'none', marginTop: 4 }}
          />
        </div>

        {/* Bottom user */}
        {!collapsed && (
          <div style={{
            position: 'absolute', bottom: 0, left: 0, right: 0,
            padding: 12, borderTop: `1px solid ${token.colorBorderSecondary}`,
          }}>
            <Dropdown menu={{ items: userMenuItems }} placement="topLeft" trigger={['click']}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 10,
                cursor: 'pointer', padding: 8, borderRadius: 10,
                transition: 'background 0.15s',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = token.colorFillSecondary)}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}
              >
                <UserAvatar name={user?.name} phone={user?.phone} avatarUrl={user?.avatarUrl} size={34} />
                <div style={{ minWidth: 0 }}>
                  <Text strong style={{ fontSize: 13, display: 'block' }} ellipsis>
                    {user?.name || user?.phone}
                  </Text>
                  <Text type="secondary" style={{ fontSize: 11 }}>{user?.role}</Text>
                </div>
              </div>
            </Dropdown>
          </div>
        )}
      </Sider>

      <Layout style={{ marginLeft: collapsed ? 80 : 240, transition: 'margin-left 0.2s' }}>
        <Header style={{
          background: token.colorBgContainer,
          borderBottom: `1px solid ${token.colorBorderSecondary}`,
          padding: '0 20px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          position: 'sticky', top: 0, zIndex: 99,
          height: 64,
        }}>
          <div
            style={{ cursor: 'pointer', fontSize: 18, color: token.colorTextSecondary, padding: 4 }}
            onClick={() => setCollapsed(!collapsed)}
          >
            {collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <ThemeToggle />
            <Badge count={0} showZero={false}>
              <div style={{ padding: '4px 8px', cursor: 'pointer', borderRadius: 8 }}>
                <BellOutlined style={{ fontSize: 18, color: token.colorTextSecondary }} />
              </div>
            </Badge>
            <Dropdown menu={{ items: userMenuItems }} placement="bottomRight" trigger={['click']}>
              <div style={{ cursor: 'pointer', marginLeft: 4 }}>
                <UserAvatar name={user?.name} phone={user?.phone} avatarUrl={user?.avatarUrl} size={32} />
              </div>
            </Dropdown>
          </div>
        </Header>

        <Content style={{
          padding: 24,
          minHeight: 'calc(100vh - 64px)',
          background: token.colorBgLayout,
        }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default AdminLayout;
