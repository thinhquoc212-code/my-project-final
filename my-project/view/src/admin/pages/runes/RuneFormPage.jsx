import runeAdminApi from '../../api/runeAdminApi';
import CrudFormPage from '../../components/CrudFormPage';

function RuneFormPage() {
  return <CrudFormPage title="Bảng Ngọc" api={runeAdminApi} backPath="/admin/runes" fields={[{ name: 'name', label: 'Name', required: true }, { name: 'tree', label: 'Tree', type: 'select', required: true, options: ['Precision', 'Domination', 'Sorcery', 'Resolve', 'Inspiration'].map((value) => ({ value, label: value })) }, { name: 'role', label: 'Role' }, { name: 'image_url', label: 'Image URL' }, { name: 'description', label: 'Description', type: 'textarea' }]} />;
}

export default RuneFormPage;
