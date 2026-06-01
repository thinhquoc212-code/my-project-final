import { Card, Table } from 'antd';
import dayjs from 'dayjs';

function TopPostsTable({ data = [] }) {
  return (
    <Card title="Bài Viết Xem Nhiều">
      <Table
        rowKey="title"
        dataSource={data}
        pagination={false}
        columns={[
          { title: 'STT', render: (_, __, index) => index + 1 },
          { title: 'Tiêu đề', dataIndex: 'title' },
          { title: 'Lượt xem', dataIndex: 'views' },
          { title: 'Ngày đăng', dataIndex: 'created_at', render: (date) => dayjs(date).format('DD/MM/YYYY HH:mm') },
        ]}
      />
    </Card>
  );
}

export default TopPostsTable;
