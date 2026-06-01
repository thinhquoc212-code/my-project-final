import { Button, Card, Form, Input, message } from 'antd';
import { LockOutlined, MailOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import adminAxios from '../api/adminAxios';
import useAdminStore from '../store/useAdminStore';
import styles from './AdminLoginPage.module.css';

function AdminLoginPage() {
  const navigate = useNavigate();
  const login = useAdminStore((state) => state.login);

  async function handleSubmit(values) {
    try {
      const response = await adminAxios.post('/auth/login', values);
      login(response.data.data);
      navigate('/admin/dashboard');
    } catch {
      message.error('Email hoặc mật khẩu sai');
    }
  }

  return (
    <main className={styles.page}>
      <Card className={styles.card}>
        <h1 className={styles.title}>LoL Guide Admin</h1>
        <Form layout="vertical" onFinish={handleSubmit}>
          <Form.Item name="email" rules={[{ required: true, message: 'Vui lòng nhập email' }]}>
            <Input prefix={<MailOutlined />} placeholder="Email" />
          </Form.Item>
          <Form.Item name="password" rules={[{ required: true, message: 'Vui lòng nhập mật khẩu' }]}>
            <Input.Password prefix={<LockOutlined />} placeholder="Mật khẩu" />
          </Form.Item>
          <Button type="primary" htmlType="submit" block>Đăng Nhập</Button>
        </Form>
        <p className={styles.hint}>Demo: admin@lolguide.local / admin123</p>
      </Card>
    </main>
  );
}

export default AdminLoginPage;
