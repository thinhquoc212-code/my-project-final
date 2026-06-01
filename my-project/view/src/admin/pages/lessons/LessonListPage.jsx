import { useEffect, useState } from 'react';
import { Button, Card, Form, Input, InputNumber, message, Modal, Popconfirm, Select, Space, Switch, Table, Tag } from 'antd';
import { useParams } from 'react-router-dom';
import lessonAdminApi from '../../api/lessonAdminApi';

function LessonListPage() {
  const { id: courseId } = useParams();
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form] = Form.useForm();
  const load = async () => { setLoading(true); try { setRows((await lessonAdminApi.getAll(courseId)).data.data || []); } finally { setLoading(false); } };
  useEffect(() => { load(); }, [courseId]);
  async function submit(values) {
    const payload = { ...values, is_preview: values.is_preview ? 1 : 0, status: values.status || 'published' };
    if (editing) await lessonAdminApi.update(editing.id, payload); else await lessonAdminApi.create(courseId, payload);
    message.success('Lưu bài học thành công'); setOpen(false); setEditing(null); form.resetFields(); load();
  }
  return (
    <Card title="Bài Học">
      <Button type="primary" onClick={() => setOpen(true)} style={{ marginBottom: 16 }}>Thêm Bài Học</Button>
      <Table rowKey="id" loading={loading} dataSource={rows} pagination={{ pageSize: 10 }} columns={[{ title: 'Số thứ tự', dataIndex: 'sort_order' }, { title: 'Tên bài', dataIndex: 'title' }, { title: 'Video URL', dataIndex: 'video_url' }, { title: 'Thời lượng', dataIndex: 'duration' }, { title: 'Xem thử', dataIndex: 'is_preview', render: (v) => Number(v) === 1 ? 'Có' : 'Không' }, { title: 'Trạng thái', dataIndex: 'status', render: (v) => <Tag color={v === 'published' ? 'green' : v === 'hidden' ? 'red' : 'gold'}>{v || 'published'}</Tag> }, { title: 'Action', render: (_, row) => <Space><Button onClick={() => { setEditing(row); form.setFieldsValue({ ...row, is_preview: Number(row.is_preview) === 1, status: row.status || 'published' }); setOpen(true); }}>Sửa</Button><Button onClick={async () => { await lessonAdminApi.update(row.id, { ...row, status: row.status === 'hidden' ? 'published' : 'hidden' }); message.success('Cập nhật trạng thái bài học'); load(); }}>{row.status === 'hidden' ? 'Hiện' : 'Ẩn'}</Button><Popconfirm title="Xác nhận xoá?" onConfirm={async () => { await lessonAdminApi.remove(row.id); load(); }}><Button danger>Xoá</Button></Popconfirm></Space> }]} />
      <Modal title="Bài học" open={open} onCancel={() => setOpen(false)} onOk={() => form.submit()}>
        <Form form={form} layout="vertical" onFinish={submit}>
          <Form.Item name="title" label="Title" rules={[{ required: true }]}><Input /></Form.Item>
          <Form.Item name="video_url" label="Video URL"><Input /></Form.Item>
          <Form.Item name="duration" label="Duration"><Input /></Form.Item>
          <Form.Item name="sort_order" label="Sort Order"><InputNumber style={{ width: '100%' }} /></Form.Item>
          <Form.Item name="is_preview" label="Xem thử" valuePropName="checked"><Switch /></Form.Item>
          <Form.Item name="status" label="Trạng thái" initialValue="published">
            <Select options={[{ value: 'published', label: 'Hiển thị' }, { value: 'draft', label: 'Nháp' }, { value: 'hidden', label: 'Ẩn' }]} />
          </Form.Item>
        </Form>
      </Modal>
    </Card>
  );
}

export default LessonListPage;
