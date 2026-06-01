import { Card, Tabs } from 'antd';
import DashboardPage from '../DashboardPage';

function StatsPage() {
  return (
    <Card>
      <Tabs
        items={[
          { key: 'revenue', label: 'Doanh Thu', children: <DashboardPage /> },
          { key: 'users', label: 'Người Dùng', children: <DashboardPage /> },
          { key: 'courses', label: 'Khoá Học', children: <DashboardPage /> },
          { key: 'posts', label: 'Bài Viết', children: <DashboardPage /> },
        ]}
      />
    </Card>
  );
}

export default StatsPage;
