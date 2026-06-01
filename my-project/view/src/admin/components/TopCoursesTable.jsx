import { Card, Table } from 'antd';

const money = (value) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value || 0);

function TopCoursesTable({ data = [] }) {
  return (
    <Card title="Khoá Học Bán Chạy">
      <Table
        rowKey="title"
        dataSource={data}
        pagination={false}
        columns={[
          { title: 'STT', render: (_, __, index) => index + 1 },
          { title: 'Tên khoá', dataIndex: 'title' },
          { title: 'Lượt mua', dataIndex: 'sales' },
          { title: 'Doanh thu', dataIndex: 'revenue', render: money },
        ]}
      />
    </Card>
  );
}

export default TopCoursesTable;
