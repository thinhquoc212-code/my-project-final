import { useEffect, useState } from 'react';
import { Alert, Col, Row, Spin } from 'antd';
import { BookOutlined, DollarOutlined, FileTextOutlined, ShoppingCartOutlined, TeamOutlined } from '@ant-design/icons';
import statsAdminApi from '../api/statsAdminApi';
import StatCard from '../components/StatCard';
import RevenueChart from '../components/RevenueChart';
import NewUsersChart from '../components/NewUsersChart';
import TopCoursesTable from '../components/TopCoursesTable';
import TopPostsTable from '../components/TopPostsTable';

function DashboardPage() {
  const [overview, setOverview] = useState(null);
  const [revenue, setRevenue] = useState([]);
  const [usersChart, setUsersChart] = useState([]);
  const [topCourses, setTopCourses] = useState([]);
  const [topPosts, setTopPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([
      statsAdminApi.getOverview(),
      statsAdminApi.getRevenueChart({ year: new Date().getFullYear() }),
      statsAdminApi.getNewUsersChart({ year: new Date().getFullYear() }),
      statsAdminApi.getTopCourses(),
      statsAdminApi.getTopPosts(),
    ]).then(([overviewRes, revenueRes, usersRes, coursesRes, postsRes]) => {
      setOverview(overviewRes.data.data);
      setRevenue(revenueRes.data.data);
      setUsersChart(usersRes.data.data);
      setTopCourses(coursesRes.data.data);
      setTopPosts(postsRes.data.data);
    }).catch(() => {
      setError('Không thể tải dashboard');
    }).finally(() => setLoading(false));
  }, []);

  if (loading) return <Spin />;
  if (error) return <Alert type="error" message={error} />;

  const money = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(overview?.orders?.totalRevenue || 0);

  return (
    <Row gutter={[16, 16]}>
      <Col xs={24} md={12} xl={5}><StatCard title="Người Dùng" value={overview?.users?.total || 0} icon={<TeamOutlined />} color="#52c41a" /></Col>
      <Col xs={24} md={12} xl={5}><StatCard title="Khoá Học" value={overview?.courses?.total || 0} icon={<BookOutlined />} color="#fa8c16" /></Col>
      <Col xs={24} md={12} xl={5}><StatCard title="Bài Viết" value={overview?.posts?.total || 0} icon={<FileTextOutlined />} color="#722ed1" /></Col>
      <Col xs={24} md={12} xl={5}><StatCard title="Đơn Hàng" value={overview?.orders?.total || 0} icon={<ShoppingCartOutlined />} color="#f5222d" /></Col>
      <Col xs={24} md={12} xl={4}><StatCard title="Doanh Thu" value={money} icon={<DollarOutlined />} color="#d48806" /></Col>
      <Col xs={24} xl={14}><RevenueChart data={revenue} /></Col>
      <Col xs={24} xl={10}><NewUsersChart data={usersChart} /></Col>
      <Col xs={24} xl={12}><TopCoursesTable data={topCourses} /></Col>
      <Col xs={24} xl={12}><TopPostsTable data={topPosts} /></Col>
    </Row>
  );
}

export default DashboardPage;
