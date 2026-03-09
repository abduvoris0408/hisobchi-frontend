import React from 'react';
import { Provider, useSelector } from 'react-redux';
import { ConfigProvider, App as AntApp, theme as antTheme } from 'antd';
import { store } from '@/store';
import type { RootState } from '@/store';
import AppRouter from '@/app/router';
import dayjs from 'dayjs';
import 'dayjs/locale/uz';
import localeData from 'dayjs/plugin/localeData';

dayjs.extend(localeData);
dayjs.locale('uz');

// ── Inner: reads theme from Redux ─────────────────────────────────────────────
const ThemedApp: React.FC = () => {
  const mode = useSelector((s: RootState) => s.theme.mode);
  const isDark = mode === 'dark';

  return (
    <ConfigProvider
      theme={{
        algorithm: isDark ? antTheme.darkAlgorithm : antTheme.defaultAlgorithm,
        token: {
          colorPrimary: '#1677ff',
          borderRadius: 8,
          fontFamily: "'DM Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
          colorBgLayout: isDark ? '#0d1117' : '#f5f6f8',
          colorBgContainer: isDark ? '#161b22' : '#ffffff',
          colorBgElevated: isDark ? '#1c2128' : '#ffffff',
          colorBorderSecondary: isDark ? '#30363d' : '#f0f0f0',
          boxShadow: isDark
            ? '0 4px 16px rgba(0,0,0,0.4)'
            : '0 4px 16px rgba(0,0,0,0.08)',
        },
        components: {
          Layout: {
            siderBg: isDark ? '#161b22' : '#ffffff',
            headerBg: isDark ? '#161b22' : '#ffffff',
          },
          Menu: {
            itemSelectedBg: isDark ? '#1f2d3d' : '#e6f4ff',
            itemSelectedColor: '#1677ff',
            itemBorderRadius: 8,
            itemMarginInline: 8,
            darkItemBg: '#161b22',
            darkSubMenuItemBg: '#161b22',
          },
          Card: {
            boxShadow: isDark
              ? '0 1px 3px rgba(0,0,0,0.3)'
              : '0 1px 3px rgba(0,0,0,0.06)',
          },
          Table: {
            headerBg: isDark ? '#1c2128' : '#fafafa',
            rowHoverBg: isDark ? '#1f2731' : '#f5faff',
          },
        },
      }}
    >
      <AntApp>
        <AppRouter />
      </AntApp>
    </ConfigProvider>
  );
};

// ── Root: provides Redux store ────────────────────────────────────────────────
const App: React.FC = () => (
  <Provider store={store}>
    <ThemedApp />
  </Provider>
);

export default App;
