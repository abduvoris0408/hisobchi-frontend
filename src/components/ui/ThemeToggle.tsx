import React from 'react';
import { Button, Tooltip } from 'antd';
import { SunOutlined, MoonOutlined } from '@ant-design/icons';
import { useDispatch, useSelector } from 'react-redux';
import { toggleTheme } from '@/store/themeSlice';
import type { RootState } from '@/store';

const ThemeToggle: React.FC = () => {
  const dispatch = useDispatch();
  const mode = useSelector((s: RootState) => s.theme.mode);

  return (
    <Tooltip title={mode === 'dark' ? "Yorug' rejim" : "Qorong'u rejim"}>
      <Button
        type="text"
        icon={mode === 'dark' ? <SunOutlined /> : <MoonOutlined />}
        onClick={() => dispatch(toggleTheme())}
        style={{ borderRadius: 8 }}
      />
    </Tooltip>
  );
};

export default ThemeToggle;
