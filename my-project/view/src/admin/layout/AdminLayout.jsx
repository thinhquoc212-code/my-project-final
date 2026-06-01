import { useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Avatar, Badge, Breadcrumb, Button, Dropdown, Layout, Menu } from 'antd';
import {
  AppstoreOutlined,
  BarChartOutlined,
  BookOutlined,
  CommentOutlined,
  CreditCardOutlined,
  DashboardOutlined,
  FileTextOutlined,
  FireOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  MessageOutlined,
  PercentageOutlined,
  PictureOutlined,
  PlayCircleOutlined,
  ReadOutlined,
  ShoppingCartOutlined,
  ShoppingOutlined,
  StarFilled,
  StarOutlined,
  TeamOutlined,
  TrophyOutlined,
  UnorderedListOutlined,
  UserOutlined,
} from '@ant-design/icons';
import useAdminStore from '../store/useAdminStore';
import styles from './AdminLayout.module.css';

const { Sider, Header, Content } = Layout;

function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [collapsed, setCollapsed] = useState(false);
  const { adminUser, logout } = useAdminStore();
  const isAdmin = adminUser?.role === 'admin';

  const items = [
    { key: '/admin/dashboard', icon: <DashboardOutlined />, label: 'Dashboard' },
    { key: 'users', icon: <TeamOutlined />, label: 'Người Dùng', children: [{ key: '/admin/users', icon: <UserOutlined />, label: 'Danh sách' }] },
    {
      key: 'lol',
      icon: <TrophyOutlined />,
      label: 'League of Legends',
      children: [
        { key: '/admin/champions', icon: <StarOutlined />, label: 'Tướng' },
        { key: '/admin/items', icon: <ShoppingOutlined />, label: 'Trang Bị' },
        { key: '/admin/runes', icon: <FireOutlined />, label: 'Bảng Ngọc' },
      ],
    },
    {
      key: 'posts',
      icon: <FileTextOutlined />,
      label: 'Bài Viết',
      children: [
        { key: '/admin/posts', icon: <UnorderedListOutlined />, label: 'Danh sách' },
        isAdmin && { key: '/admin/post-categories', icon: <AppstoreOutlined />, label: 'Danh Mục' },
      ].filter(Boolean),
    },
    {
      key: 'courses',
      icon: <BookOutlined />,
      label: 'Khoá Học',
      children: [
        { key: '/admin/courses', icon: <ReadOutlined />, label: 'Danh sách' },
        { key: '/admin/courses', icon: <PlayCircleOutlined />, label: 'Bài Học' },
      ],
    },
    { key: '/admin/orders', icon: <ShoppingCartOutlined />, label: 'Đơn Hàng' },
    { key: '/admin/payments', icon: <CreditCardOutlined />, label: 'Thanh Toán' },
    { key: '/admin/reviews', icon: <StarFilled />, label: 'Đánh Giá' },
    { key: 'comments', icon: <MessageOutlined />, label: 'Bình Luận', children: [{ key: '/admin/comments', icon: <CommentOutlined />, label: 'Duyệt bình luận' }] },
    isAdmin && { key: '/admin/vouchers', icon: <PercentageOutlined />, label: 'Voucher' },
    isAdmin && { key: '/admin/banners', icon: <PictureOutlined />, label: 'Banner' },
    { key: '/admin/stats', icon: <BarChartOutlined />, label: 'Báo Cáo Thống Kê' },
  ].filter(Boolean);

  const breadcrumbItems = location.pathname.split('/').filter(Boolean).map((part) => ({ title: part }));

  return (
    <Layout className={styles.layout}>
      <Sider width={256} collapsible collapsed={collapsed} trigger={null}>
        <div className={styles.logo}>{collapsed ? '🎮' : '🎮 LoL Admin'}</div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          items={items}
          onClick={({ key }) => navigate(key)}
        />
      </Sider>
      <Layout>
        <Header className={styles.header}>
          <Button icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />} onClick={() => setCollapsed((value) => !value)} />
          <div className={styles.headerRight}>
            <Badge count={5}>
              <ShoppingCartOutlined style={{ fontSize: 20 }} />
            </Badge>
            <Dropdown
              menu={{
                items: [{ key: 'logout', label: 'Đăng xuất' }],
                onClick: () => {
                  logout();
                  navigate('/admin/login');
                },
              }}
            >
              <span style={{ cursor: 'pointer' }}>
                <Avatar src={adminUser?.avatar_url}>{adminUser?.username?.[0]?.toUpperCase()}</Avatar> {adminUser?.username || 'Admin'}
              </span>
            </Dropdown>
          </div>
        </Header>
        <Content className={styles.content}>
          <Breadcrumb items={breadcrumbItems} style={{ marginBottom: 16 }} />
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
}

export default AdminLayout;
