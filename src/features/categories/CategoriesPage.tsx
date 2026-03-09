import React, { useState } from 'react';
import { Button, Tag, Typography, Modal, Form, Input, Select, Space, Popconfirm, App, Row, Col } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons';

import {
  useGetCategoriesQuery, useCreateCategoryMutation,
  useUpdateCategoryMutation, useDeleteCategoryMutation,
} from './categoriesApi';
import PageHeader from '@/components/common/PageHeader';
import AppCard from '@/components/ui/AppCard';
import AppTable from '@/components/ui/AppTable';
import type { Category, TransactionType } from '@/types';

const { Text } = Typography;

const CategoriesPage: React.FC = () => {
  const { message } = App.useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editing, setEditing] = useState<Category | null>(null);
  const [form] = Form.useForm();

  const { data: categories, isLoading, refetch } = useGetCategoriesQuery();
  const [createCategory, { isLoading: creating }] = useCreateCategoryMutation();
  const [updateCategory, { isLoading: updating }] = useUpdateCategoryMutation();
  const [deleteCategory] = useDeleteCategoryMutation();

  const openCreate = () => {
    setEditing(null);
    form.resetFields();
    setIsModalOpen(true);
  };

  const openEdit = (cat: Category) => {
    setEditing(cat);
    form.setFieldsValue(cat);
    setIsModalOpen(true);
  };

  const handleSubmit = async (values: any) => {
    try {
      if (editing) {
        await updateCategory({ id: editing.id, data: values }).unwrap();
        message.success('Kategoriya yangilandi');
      } else {
        await createCategory(values).unwrap();
        message.success('Kategoriya yaratildi');
      }
      setIsModalOpen(false);
    } catch (err: any) {
      message.error(err?.message || 'Xatolik');
    }
  };

  const columns: ColumnsType<Category> = [
    {
      title: 'Kategoriya',
      key: 'cat',
      render: (_, r) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{
            width: 34, height: 34, borderRadius: 10,
            background: r.color + '22',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 18,
          }}>
            {r.emoji}
          </div>
          <div>
            <Text strong style={{ fontSize: 13 }}>{r.nameUz}</Text>
            <br />
            <Text type="secondary" style={{ fontSize: 12 }}>{r.nameRu}</Text>
          </div>
        </div>
      ),
    },
    {
      title: 'Rang',
      key: 'color',
      width: 70,
      render: (_, r) => (
        <div style={{ width: 26, height: 26, borderRadius: 8, background: r.color, border: '1px solid rgba(0,0,0,0.08)' }} />
      ),
    },
    {
      title: 'Default',
      dataIndex: 'isDefault',
      width: 90,
      render: (v: boolean) => <Tag color={v ? 'blue' : 'default'}>{v ? 'Ha' : "Yo'q"}</Tag>,
    },
    {
      title: '',
      key: 'actions',
      width: 90,
      render: (_, r) => (
        <Space size={4}>
          <Button size="small" icon={<EditOutlined />} onClick={() => openEdit(r)} disabled={r.isDefault} />
          <Popconfirm
            title="O'chirilsinmi?"
            onConfirm={async () => {
              await deleteCategory(r.id).unwrap();
              message.success("O'chirildi");
            }}
            disabled={r.isDefault}
          >
            <Button size="small" danger icon={<DeleteOutlined />} disabled={r.isDefault} />
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const expense = categories?.filter((c) => c.type === 'EXPENSE') || [];
  const income = categories?.filter((c) => c.type === 'INCOME') || [];

  return (
    <div>
      <PageHeader
        title="Kategoriyalar"
        subtitle={`Jami ${categories?.length ?? 0} ta kategoriya`}
        breadcrumbs={[{ label: 'Kategoriyalar' }]}
        extra={
          <Button type="primary" icon={<PlusOutlined />} onClick={openCreate}>
            Yangi kategoriya
          </Button>
        }
      />

      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <AppCard title={<><Tag color="error">Xarajat</Tag> ({expense.length})</>} noPadding>
            <AppTable<Category>
              dataSource={expense}
              columns={columns}
              rowKey="id"
              loading={isLoading}
              onRefresh={refetch}
              size="small"
              styles={{ body: { padding: '0 16px 16px' } } as any}
            />
          </AppCard>
        </Col>
        <Col xs={24} lg={12}>
          <AppCard title={<><Tag color="success">Daromad</Tag> ({income.length})</>} noPadding>
            <AppTable<Category>
              dataSource={income}
              columns={columns}
              rowKey="id"
              loading={isLoading}
              size="small"
              styles={{ body: { padding: '0 16px 16px' } } as any}
            />
          </AppCard>
        </Col>
      </Row>

      <Modal
        title={editing ? 'Kategoriyani tahrirlash' : 'Yangi kategoriya'}
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        onOk={() => form.submit()}
        confirmLoading={creating || updating}
        okText={editing ? 'Saqlash' : 'Yaratish'}
        cancelText="Bekor qilish"
      >
        <Form form={form} onFinish={handleSubmit} layout="vertical" style={{ marginTop: 16 }}>
          <Row gutter={12}>
            <Col span={12}>
              <Form.Item name="nameUz" label="O'zbekcha" rules={[{ required: true }]}>
                <Input placeholder="Oziq-ovqat" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="nameRu" label="Ruscha" rules={[{ required: true }]}>
                <Input placeholder="Еда" />
              </Form.Item>
            </Col>
          </Row>
          <Form.Item name="name" label="English" rules={[{ required: true }]}>
            <Input placeholder="Food" />
          </Form.Item>
          <Row gutter={12}>
            <Col span={8}>
              <Form.Item name="emoji" label="Emoji" rules={[{ required: true }]}>
                <Input placeholder="🍔" style={{ fontSize: 22, textAlign: 'center' }} maxLength={2} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="color" label="Rang (hex)" rules={[{ required: true }]}>
                <Input placeholder="#FF6B6B" />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item name="type" label="Tur" rules={[{ required: true }]}>
                <Select options={[
                  { label: '↑ Daromad', value: 'INCOME' },
                  { label: '↓ Xarajat', value: 'EXPENSE' },
                ]} />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>
    </div>
  );
};

export default CategoriesPage;
