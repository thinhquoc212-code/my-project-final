import runeAdminApi from '../../api/runeAdminApi';
import CrudListPage from '../../components/CrudListPage';

function RuneListPage() {
  return <CrudListPage title="Bảng Ngọc" api={runeAdminApi} createPath="/admin/runes/create" editPath={(row) => `/admin/runes/${row.id}/edit`} columns={[['image_url', 'Ảnh'], ['name', 'Tên'], ['tree', 'Tree'], ['role', 'Role'], ['created_at', 'Ngày tạo']]} />;
}

export default RuneListPage;
