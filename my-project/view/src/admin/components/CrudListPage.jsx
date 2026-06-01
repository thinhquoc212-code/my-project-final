import { useCallback, useEffect, useMemo, useState } from 'react';
import { Button, Card, Empty, Image, Input, message, Popconfirm, Space, Switch, Table, Tag } from 'antd';
import { DeleteOutlined, EditOutlined, PlusOutlined, ReloadOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import { useNavigate } from 'react-router-dom';
import useAdminStore from '../store/useAdminStore';

const money = (value) => new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value || 0);

function valueColumn(key, title) {
  if (key.includes('image') || key.includes('thumbnail') || key === 'avatar_url') {
    return { title, dataIndex: key, render: (src) => src ? <Image src={src} width={44} height={44} style={{ objectFit: 'cover', borderRadius: 6 }} /> : '-' };
  }
  if (key.includes('price') || key.includes('amount') || key.includes('revenue')) {
    return { title, dataIndex: key, render: money };
  }
  if (key.includes('status')) {
    return { title, dataIndex: key, render: (value) => <Tag color={value === 'paid' || value === 'published' || value === 'active' || value === 'approved' || value === 'visible' ? 'green' : value === 'pending' || value === 'draft' ? 'gold' : 'red'}>{value}</Tag> };
  }
  if (key.includes('role')) {
    return { title, dataIndex: key, render: (value) => <Tag color={value === 'admin' ? 'red' : value === 'instructor' ? 'orange' : 'green'}>{value}</Tag> };
  }
  if (key.includes('created_at') || key.includes('paid_at') || key.includes('last_login')) {
    return { title, dataIndex: key, render: (value) => value ? dayjs(value).format('DD/MM/YYYY HH:mm') : '-' };
  }
  return { title, dataIndex: key, ellipsis: true };
}

function CrudListPage({
  title,
  api,
  columns = [],
  createPath,
  editPath,
  filters,
  extraActions,
  visibilityAction,
}) {
  const navigate = useNavigate();
  const adminUser = useAdminStore((state) => state.adminUser);
  const isAdmin = adminUser?.role === 'admin';
  const [rows, setRows] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await api.getAll({ page, limit, search, ...filters });
      setRows(response.data.data || []);
      setTotal(response.data.total || response.data.data?.length || 0);
    } catch (requestError) {
      setError(requestError.response?.data?.error || 'Không thể tải dữ liệu');
      message.error('Không thể tải dữ liệu');
    } finally {
      setLoading(false);
    }
  }, [api, filters, limit, page, search]);

  useEffect(() => {
    load();
  }, [load]);

  const tableColumns = useMemo(() => [
    ...columns.map((column) => {
      if (Array.isArray(column)) return valueColumn(column[0], column[1]);
      if (column?.render) {
        const originalRender = column.render;
        return {
          ...column,
          render: (value, record, index) => originalRender(value, record, load, index),
        };
      }
      return column;
    }),
    visibilityAction && {
      title: 'Hiển thị',
      dataIndex: 'is_visible',
      render: (value, record) => (
        <Switch
          checked={Number(value) === 1}
          onChange={async (checked) => {
            await visibilityAction(record.id, checked ? 1 : 0);
            message.success('Cập nhật hiển thị thành công');
            load();
          }}
        />
      ),
    },
    {
      title: 'Action',
      fixed: 'right',
      render: (_, record) => (
        <Space>
          {extraActions?.(record, load)}
          {editPath && <Button icon={<EditOutlined />} onClick={() => navigate(editPath(record))} />}
          {api.remove && (
            <Popconfirm title="Xác nhận xoá?" onConfirm={async () => {
              await api.remove(record.id);
              message.success('Xoá thành công');
              load();
            }}>
              <Button danger icon={<DeleteOutlined />} disabled={!isAdmin && ['users', 'vouchers', 'banners'].some((name) => title.toLowerCase().includes(name))} />
            </Popconfirm>
          )}
        </Space>
      ),
    },
  ].filter(Boolean), [api, columns, editPath, extraActions, isAdmin, load, navigate, title, visibilityAction]);

  return (
    <Card>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 16, marginBottom: 16 }}>
        <div>
          <h2 style={{ margin: 0 }}>{title} <Tag>{total}</Tag></h2>
          {error && <Tag color="red">{error}</Tag>}
        </div>
        <Space>
          <Input.Search allowClear placeholder="Tìm kiếm..." onSearch={(value) => { setSearch(value); setPage(1); }} style={{ width: 280 }} />
          <Button icon={<ReloadOutlined />} onClick={load}>Làm Mới</Button>
          {createPath && <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate(createPath)}>Thêm Mới</Button>}
        </Space>
      </div>
      <Table
        rowKey="id"
        loading={loading}
        dataSource={rows}
        columns={tableColumns}
        locale={{ emptyText: error ? <Empty description={error} /> : <Empty description="Không có dữ liệu" /> }}
        pagination={{
          current: page,
          pageSize: limit,
          total,
          showSizeChanger: true,
          showTotal: (value) => `Tổng ${value} bản ghi`,
        }}
        onChange={(pagination) => {
          setPage(pagination.current);
          setLimit(pagination.pageSize);
        }}
        scroll={{ x: 900 }}
      />
    </Card>
  );
}

export default CrudListPage;
