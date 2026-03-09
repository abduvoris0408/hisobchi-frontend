import React from 'react';
import { Dropdown, Button } from 'antd';
import { MoreOutlined } from '@ant-design/icons';
import type { MenuProps } from 'antd';

interface ActionMenuProps {
  items: MenuProps['items'];
}

const ActionMenu: React.FC<ActionMenuProps> = ({ items }) => (
  <Dropdown menu={{ items }} trigger={['click']} placement="bottomRight">
    <Button
      type="text"
      icon={<MoreOutlined />}
      size="small"
      style={{ borderRadius: 6 }}
      onClick={(e) => e.stopPropagation()}
    />
  </Dropdown>
);

export default ActionMenu;
