import { useEffect, useState } from 'react';
import { Button, Card, Form, Input, message, Popconfirm, Space, Table } from 'antd';
import adminAxios from '../../api/adminAxios';

function PostCategoryPage() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [form] = Form.useForm();
  const load = async () => {
    setLoading(true);
    try { setRows((await adminAxios.get('/post-categories')).data.data || []); } finally { setLoading(false); }
  };
  useEffect(() => { load(); }, []);
  return (
    <Card title="Danh Mục Bài Viết">
      <Form form={form} layout="inline" onFinish={async (values) => { await adminAxios.post('/post-categories', values); message.success('Tạo danh mục thành công'); form.resetFields(); load(); }} style={{ marginBottom: 16 }}>
        <Form.Item name="name" rules={[{ required: true }]}><Input placeholder="Name" /></Form.Item>
        <Form.Item name="slug" rules={[{ required: true }]}><Input placeholder="Slug" /></Form.Item>
        <Button htmlType="submit" type="primary">Thêm</Button>
      </Form>
      <Table rowKey="id" loading={loading} dataSource={rows} pagination={{ pageSize: 10 }} columns={[{ title: 'Name', dataIndex: 'name' }, { title: 'Slug', dataIndex: 'slug' }, { title: 'Action', render: (_, row) => <Space><Popconfirm title="Xác nhận xoá?" onConfirm={async () => { await adminAxios.delete(`/post-categories/${row.id}`); load(); }}><Button danger>Xoá</Button></Popconfirm></Space> }]} />
    </Card>
  );
}

export default PostCategoryPage;
