import { useEffect, useState } from 'react';
import { Button, Card, Descriptions, message, Table, Tag } from 'antd';
import { useParams } from 'react-router-dom';
import orderAdminApi from '../../api/orderAdminApi';

function OrderDetailPage() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const load = async () => setOrder((await orderAdminApi.getById(id)).data.data);
  useEffect(() => { load(); }, [id]);
  if (!order) return <Card loading />;
  return (
    <Card title={`Đơn hàng ${order.order_code}`}>
      <Descriptions bordered column={2} items={Object.entries(order).filter(([key]) => !['payments'].includes(key)).map(([key, value]) => ({ key, label: key, children: String(value ?? '-') }))} />
      {order.status === 'pending' && <Button type="primary" style={{ marginTop: 16 }} onClick={async () => { await orderAdminApi.updateStatus(id, 'paid'); message.success('Đã xác nhận thanh toán'); load(); }}>Xác nhận thanh toán</Button>}
      <Table style={{ marginTop: 24 }} rowKey="id" dataSource={order.payments || []} pagination={false} columns={[{ title: 'Mã GD', dataIndex: 'transaction_code' }, { title: 'Method', dataIndex: 'method' }, { title: 'Số tiền', dataIndex: 'amount' }, { title: 'Status', dataIndex: 'status', render: (v) => <Tag>{v}</Tag> }, { title: 'Note', dataIndex: 'note' }]} />
    </Card>
  );
}

export default OrderDetailPage;
