import itemAdminApi from '../../api/itemAdminApi';
import CrudListPage from '../../components/CrudListPage';

function ItemListPage() {
  return <CrudListPage title="Trang Bị" api={itemAdminApi} createPath="/admin/items/create" editPath={(row) => `/admin/items/${row.id}/edit`} columns={[['image_url', 'Ảnh'], ['name', 'Tên'], ['price', 'Giá'], ['created_at', 'Ngày tạo']]} />;
}

export default ItemListPage;
