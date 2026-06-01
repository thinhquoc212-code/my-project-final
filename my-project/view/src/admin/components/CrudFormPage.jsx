import { useEffect, useMemo, useState } from 'react';
import { Button, Card, Form, Input, InputNumber, message, Select, Space, Switch } from 'antd';
import { useNavigate, useParams } from 'react-router-dom';

function CrudFormPage({ title, api, fields = [], backPath }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const isEdit = Boolean(id);

  useEffect(() => {
    if (!isEdit || !api.getById) return;
    setLoading(true);
    api.getById(id)
      .then((response) => form.setFieldsValue(response.data.data))
      .catch(() => message.error('Không thể tải dữ liệu'))
      .finally(() => setLoading(false));
  }, [api, form, id, isEdit]);

  const controls = useMemo(() => fields.map((field) => {
    let input = <Input />;
    if (field.type === 'textarea') input = <Input.TextArea rows={field.rows || 5} />;
    if (field.type === 'number') input = <InputNumber style={{ width: '100%' }} addonAfter={field.suffix} />;
    if (field.type === 'select') input = <Select options={field.options} mode={field.mode} />;
    if (field.type === 'switch') input = <Switch />;
    return (
      <Form.Item
        key={field.name}
        name={field.name}
        label={field.label}
        valuePropName={field.type === 'switch' ? 'checked' : 'value'}
        rules={field.required ? [{ required: true, message: `Vui lòng nhập ${field.label}` }] : []}
      >
        {input}
      </Form.Item>
    );
  }), [fields]);

  async function handleSubmit(values) {
    setLoading(true);
    try {
      const payload = { ...values };
      for (const field of fields) {
        if (field.type === 'switch') payload[field.name] = values[field.name] ? 1 : 0;
      }
      if (isEdit) await api.update(id, payload);
      else await api.create(payload);
      message.success(isEdit ? 'Cập nhật thành công' : 'Tạo mới thành công');
      if (!isEdit) form.resetFields();
      navigate(backPath);
    } catch (error) {
      message.error(error.response?.data?.error || 'Không thể lưu dữ liệu');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card title={`${isEdit ? 'Cập nhật' : 'Tạo mới'} ${title}`}>
      <Form form={form} layout="vertical" onFinish={handleSubmit} disabled={loading}>
        {controls}
        <Form.Item>
          <Space>
            <Button type="primary" htmlType="submit" loading={loading}>Lưu</Button>
            <Button onClick={() => navigate(backPath)}>Huỷ</Button>
          </Space>
        </Form.Item>
      </Form>
    </Card>
  );
}

export default CrudFormPage;
