import itemAdminApi from '../../api/itemAdminApi';
import CrudFormPage from '../../components/CrudFormPage';

function ItemFormPage() {
  return <CrudFormPage title="Trang Bị" api={itemAdminApi} backPath="/admin/items" fields={[{ name: 'name', label: 'Name', required: true }, { name: 'price', label: 'Price', type: 'number', suffix: '₫' }, { name: 'image_url', label: 'Image URL' }, { name: 'description', label: 'Description', type: 'textarea' }]} />;
}

export default ItemFormPage;
