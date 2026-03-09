import React from 'react';
import { Form, Input, Button, Typography, Alert, Row, Col, Divider, App } from 'antd';
import { SendOutlined, BellOutlined } from '@ant-design/icons';

import { useBroadcastMutation, useGetDashboardStatsQuery } from '../dashboard/adminApi';
import PageHeader from '@/components/common/PageHeader';
import AppCard from '@/components/ui/AppCard';
import { formatNumber } from '@/lib/utils';

const { Text, Paragraph } = Typography;
const { TextArea } = Input;

const BroadcastPage: React.FC = () => {
  const { message } = App.useApp();
  const [form] = Form.useForm();
  const [broadcast, { isLoading }] = useBroadcastMutation();
  const { data: stats } = useGetDashboardStatsQuery();

  const title = Form.useWatch('title', form) || '';
  const body = Form.useWatch('body', form) || '';

  const handleSend = async (values: { title: string; body: string }) => {
    try {
      const res = await broadcast(values).unwrap();
      message.success(res.message);
      form.resetFields();
    } catch (err: any) {
      message.error(err?.message || 'Xatolik yuz berdi');
    }
  };

  return (
    <div>
      <PageHeader
        title="Xabar yuborish"
        subtitle="Barcha faol foydalanuvchilarga push xabar yuborish"
        breadcrumbs={[{ label: 'Xabar yuborish' }]}
      />

      <Row gutter={[24, 24]}>
        {/* Form */}
        <Col xs={24} lg={14}>
          <AppCard>
            <Alert
              message={
                <Text>
                  Xabar <Text strong>{formatNumber(stats?.users.active ?? 0)}</Text> ta faol
                  foydalanuvchiga yuboriladi
                </Text>
              }
              type="info"
              showIcon
              style={{ marginBottom: 24 }}
            />

            <Form form={form} onFinish={handleSend} layout="vertical" size="large">
              <Form.Item
                name="title"
                label="Sarlavha"
                rules={[
                  { required: true, message: 'Sarlavha kiriting' },
                  { max: 100, message: 'Max 100 belgi' },
                ]}
              >
                <Input placeholder="🎉 Yangilik!" showCount maxLength={100} />
              </Form.Item>

              <Form.Item
                name="body"
                label="Xabar matni"
                rules={[
                  { required: true, message: 'Xabar matnini kiriting' },
                  { max: 500, message: 'Max 500 belgi' },
                ]}
              >
                <TextArea
                  placeholder="Hisobchi yangi funksiyalar bilan yangilandi..."
                  rows={5}
                  showCount
                  maxLength={500}
                />
              </Form.Item>

              <Button
                type="primary"
                htmlType="submit"
                loading={isLoading}
                icon={<SendOutlined />}
                size="large"
                style={{ minWidth: 180 }}
              >
                Xabar yuborish
              </Button>
            </Form>
          </AppCard>
        </Col>

        {/* Notification preview */}
        <Col xs={24} lg={10}>
          <AppCard title="Ko'rinish (preview)">
            <div style={{ display: 'flex', justifyContent: 'center', padding: '8px 0 16px' }}>
              <div style={{
                width: 280,
                background: 'rgba(128,128,128,0.08)',
                borderRadius: 20,
                padding: '16px 12px',
                border: '2px solid rgba(128,128,128,0.15)',
              }}>
                <div style={{
                  background: 'var(--bg, rgba(255,255,255,0.95))',
                  borderRadius: 14,
                  padding: 14,
                  boxShadow: '0 4px 16px rgba(0,0,0,0.08)',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                    <div style={{
                      width: 28, height: 28, borderRadius: 8,
                      background: 'linear-gradient(135deg, #1677ff, #0958d9)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}>
                      <BellOutlined style={{ color: '#fff', fontSize: 13 }} />
                    </div>
                    <div>
                      <Text strong style={{ fontSize: 12 }}>Hisobchi</Text>
                      <Text type="secondary" style={{ fontSize: 11, display: 'block' }}>Hozir</Text>
                    </div>
                  </div>
                  <Text strong style={{ fontSize: 14, display: 'block', marginBottom: 4 }}>
                    {title || 'Xabar sarlavhasi...'}
                  </Text>
                  <Text type="secondary" style={{ fontSize: 13 }}>
                    {body || "Xabar matni bu yerda ko'rinadi..."}
                  </Text>
                </div>
                <Text type="secondary" style={{ fontSize: 11, display: 'block', textAlign: 'center', marginTop: 10 }}>
                  Push notification ko'rinishi
                </Text>
              </div>
            </div>

            <Divider style={{ margin: '8px 0 12px' }} />
            <Paragraph type="secondary" style={{ fontSize: 13, margin: 0 }}>
              ⚠️ Xabar yuborilgandan keyin qaytarib bo'lmaydi. Matnni e'tibor bilan tekshiring.
            </Paragraph>
          </AppCard>
        </Col>
      </Row>
    </div>
  );
};

export default BroadcastPage;
