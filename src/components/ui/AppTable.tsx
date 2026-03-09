import React from 'react';
import { Table, Input, Button, Empty, theme } from 'antd';
import type { TableProps } from 'antd';
import { SearchOutlined, ReloadOutlined } from '@ant-design/icons';

interface AppTableProps<T> extends Omit<TableProps<T>, 'pagination'> {
  // Pagination
  total?: number;
  page?: number;
  pageSize?: number;
  onPageChange?: (page: number) => void;

  // Search
  searchValue?: string;
  searchPlaceholder?: string;
  onSearch?: (val: string) => void;
  onSearchClear?: () => void;

  // Toolbar extra
  toolbarLeft?: React.ReactNode;
  toolbarRight?: React.ReactNode;

  // Refetch
  onRefresh?: () => void;

  // Loading
  loading?: boolean;
}

function AppTable<T extends object>({
  total,
  page = 1,
  pageSize = 20,
  onPageChange,
  searchValue,
  searchPlaceholder = 'Qidirish...',
  onSearch,
  onSearchClear,
  toolbarLeft,
  toolbarRight,
  onRefresh,
  loading,
  ...tableProps
}: AppTableProps<T>) {
  const { token } = theme.useToken();
  const hasToolbar = onSearch || toolbarLeft || toolbarRight || onRefresh;

  return (
    <div>
      {hasToolbar && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 8,
            marginBottom: 16,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1, flexWrap: 'wrap' }}>
            {onSearch && (
              <Input
                prefix={<SearchOutlined style={{ color: token.colorTextPlaceholder }} />}
                placeholder={searchPlaceholder}
                value={searchValue}
                onChange={(e) => {
                  if (!e.target.value && onSearchClear) onSearchClear();
                  else onSearch(e.target.value);
                }}
                onPressEnter={(e) => onSearch((e.target as HTMLInputElement).value)}
                allowClear
                onClear={onSearchClear}
                style={{ width: 280, borderRadius: token.borderRadius }}
              />
            )}
            {toolbarLeft}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {toolbarRight}
            {onRefresh && (
              <Button
                icon={<ReloadOutlined />}
                onClick={onRefresh}
                style={{ borderRadius: token.borderRadius }}
              />
            )}
          </div>
        </div>
      )}

      <Table<T>
        {...tableProps}
        loading={loading}
        pagination={
          total !== undefined
            ? {
                current: page,
                pageSize,
                total,
                onChange: onPageChange,
                showSizeChanger: false,
                showTotal: (t) => `Jami ${t} ta`,
                style: { marginBottom: 0 },
              }
            : false
        }
        locale={{
          emptyText: (
            <Empty
              image={Empty.PRESENTED_IMAGE_SIMPLE}
              description="Ma'lumot topilmadi"
              style={{ padding: '32px 0' }}
            />
          ),
        }}
        style={{ borderRadius: token.borderRadius, ...tableProps.style }}
      />
    </div>
  );
}

export default AppTable;
