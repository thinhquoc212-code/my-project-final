import { Card } from 'antd';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

function RevenueChart({ data = [] }) {
  return (
    <Card title="Doanh Thu Theo Tháng">
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis />
          <Tooltip formatter={(value) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value)} />
          <Bar dataKey="revenue" fill="#1890ff" />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}

export default RevenueChart;
