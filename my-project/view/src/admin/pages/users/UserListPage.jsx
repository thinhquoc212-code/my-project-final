import { Button, message, Select, Space } from 'antd';
import userAdminApi from '../../api/userAdminApi';
import CrudListPage from '../../components/CrudListPage';

function UserListPage() {
  return (
    <CrudListPage
      title="Người Dùng"
      api={userAdminApi}
      createPath="/admin/users/create"
      editPath={(row) => `/admin/users/${row.id}/edit`}
      columns={[['avatar_url', 'Avatar'], ['username', 'Username'], ['email', 'Email'], ['role', 'Role'], ['status', 'Status'], ['created_at', 'Ngày tạo']]}
      extraActions={(row, reload) => (
        <Space>
          <Button onClick={async () => { await userAdminApi.updateStatus(row.id, row.status === 'banned' ? 'active' : 'banned'); message.success('Cập nhật trạng thái'); reload(); }}>
            {row.status === 'banned' ? 'Unban' : 'Ban'}
          </Button>
          <Select
            value={row.role}
            style={{ width: 120 }}
            options={['admin', 'instructor', 'student'].map((role) => ({ value: role, label: role }))}
            onChange={async (role) => { await userAdminApi.updateRole(row.id, role); message.success('Cập nhật quyền'); reload(); }}
          />
        </Space>
      )}
    />
  );
}

export default UserListPage;
