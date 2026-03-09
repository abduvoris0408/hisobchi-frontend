import React, { useState } from 'react';
import { Form, Input, Button, Typography, Alert, theme, Card } from 'antd';
import { MobileOutlined, SafetyOutlined, RiseOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useSendOtpMutation, useVerifyOtpMutation } from './authApi';
import { setCredentials } from './authSlice';
import { message } from 'antd';

const { Title, Text } = Typography;

const LoginPage: React.FC = () => {
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = useState('');
  const [countdown, setCountdown] = useState(0);
  const { token } = theme.useToken();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [sendOtp, { isLoading: sendingOtp, error: sendError }] = useSendOtpMutation();
  const [verifyOtp, { isLoading: verifying, error: verifyError }] = useVerifyOtpMutation();

  const [phoneForm] = Form.useForm();
  const [otpForm] = Form.useForm();

  const startCountdown = (seconds: number) => {
    setCountdown(seconds);
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleSendOtp = async (values: { phone: string }) => {
    const formattedPhone = values.phone.startsWith('+') ? values.phone : `+998${values.phone}`;
    try {
      const res = await sendOtp({ phone: formattedPhone }).unwrap();
      setPhone(formattedPhone);
      setStep('otp');
      startCountdown(res.expiresIn || 120);
      message.success('SMS kod yuborildi!');
    } catch {
      // Error handled below
    }
  };

  const handleVerifyOtp = async (values: { code: string }) => {
    try {
      const res = await verifyOtp({ phone, code: values.code }).unwrap();

      if (res.user.role !== 'ADMIN') {
        message.error('Siz admin emassiz!');
        return;
      }

      dispatch(setCredentials({ user: res.user, accessToken: res.accessToken, refreshToken: res.refreshToken }));
      message.success('Xush kelibsiz!');
      navigate('/');
    } catch {
      // Error handled below
    }
  };

  const errorMsg = (sendError || verifyError) as { message?: string } | undefined;

  return (
    <div
      style={{
        minHeight: '100vh',
        background: token.colorBgLayout,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
      }}
    >
      <div style={{ width: '100%', maxWidth: 400 }}>
        {/* Brand */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 16,
              background: 'linear-gradient(135deg, #1677ff 0%, #0958d9 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 16px',
              boxShadow: '0 8px 24px rgba(22,119,255,0.3)',
            }}
          >
            <RiseOutlined style={{ color: '#fff', fontSize: 26 }} />
          </div>
          <Title level={3} style={{ margin: 0 }}>
            Hisobchi Admin
          </Title>
          <Text type="secondary">Boshqaruv paneli</Text>
        </div>

        <Card style={{ borderRadius: 16 }} styles={{ body: { padding: 32 } }}>
          {step === 'phone' ? (
            <>
              <Title level={5} style={{ marginTop: 0 }}>
                Kirish
              </Title>
              <Text type="secondary" style={{ display: 'block', marginBottom: 24 }}>
                Telefon raqamingizni kiriting
              </Text>

              {errorMsg?.message && (
                <Alert message={errorMsg.message} type="error" showIcon style={{ marginBottom: 16 }} />
              )}

              <Form form={phoneForm} onFinish={handleSendOtp} layout="vertical" size="large">
                <Form.Item
                  name="phone"
                  label="Telefon raqam"
                  rules={[
                    { required: true, message: 'Telefon raqamni kiriting' },
                    {
                      pattern: /^(\+998|998|0)?[0-9]{9}$/,
                      message: "+998XXXXXXXXX formatida kiriting",
                    },
                  ]}
                >
                  <Input
                    prefix={<MobileOutlined style={{ color: token.colorTextPlaceholder }} />}
                    placeholder="+998 90 123 45 67"
                    style={{ borderRadius: 8 }}
                  />
                </Form.Item>

                <Button
                  type="primary"
                  htmlType="submit"
                  loading={sendingOtp}
                  block
                  style={{ height: 44, borderRadius: 8, fontWeight: 600 }}
                >
                  SMS kod yuborish
                </Button>
              </Form>
            </>
          ) : (
            <>
              <Title level={5} style={{ marginTop: 0 }}>
                Kodni tasdiqlang
              </Title>
              <Text type="secondary" style={{ display: 'block', marginBottom: 24 }}>
                {phone} raqamiga yuborilgan 6 xonali kodni kiriting
              </Text>

              {errorMsg?.message && (
                <Alert message={errorMsg.message} type="error" showIcon style={{ marginBottom: 16 }} />
              )}

              <Form form={otpForm} onFinish={handleVerifyOtp} layout="vertical" size="large">
                <Form.Item
                  name="code"
                  label="SMS kod"
                  rules={[
                    { required: true, message: 'Kodni kiriting' },
                    { len: 6, message: '6 xonali kod kiriting' },
                  ]}
                >
                  <Input
                    prefix={<SafetyOutlined style={{ color: token.colorTextPlaceholder }} />}
                    placeholder="123456"
                    maxLength={6}
                    style={{ borderRadius: 8, letterSpacing: 8, textAlign: 'center', fontSize: 20 }}
                  />
                </Form.Item>

                <Button
                  type="primary"
                  htmlType="submit"
                  loading={verifying}
                  block
                  style={{ height: 44, borderRadius: 8, fontWeight: 600, marginBottom: 12 }}
                >
                  Tasdiqlash
                </Button>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Button type="link" onClick={() => setStep('phone')} style={{ padding: 0 }}>
                    ← Raqamni o'zgartirish
                  </Button>
                  {countdown > 0 ? (
                    <Text type="secondary" style={{ fontSize: 13 }}>
                      Qayta yuborish: {countdown}s
                    </Text>
                  ) : (
                    <Button
                      type="link"
                      onClick={() => handleSendOtp({ phone })}
                      style={{ padding: 0 }}
                    >
                      Qayta yuborish
                    </Button>
                  )}
                </div>
              </Form>
            </>
          )}
        </Card>
      </div>
    </div>
  );
};

export default LoginPage;
