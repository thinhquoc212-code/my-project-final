import userAdminApi from '../../api/userAdminApi';
import CrudFormPage from '../../components/CrudFormPage';

function UserFormPage() {
  return (
    <CrudFormPage
      title="Người Dùng"
      api={userAdminApi}
      backPath="/admin/users"
      fields={[
        { name: 'username', label: 'Username', required: true },
        { name: 'email', label: 'Email', required: true },
        { name: 'role', label: 'Role', type: 'select', required: true, options: ['admin', 'instructor', 'student'].map((value) => ({ value, label: value })) },
        { name: 'avatar_url', label: 'Avatar URL' },
      ]}
    />
  );
}

export default UserFormPage;
