import championAdminApi from '../../api/championAdminApi';
import CrudFormPage from '../../components/CrudFormPage';

function ChampionFormPage() {
  return (
    <CrudFormPage
      title="Tướng"
      api={championAdminApi}
      backPath="/admin/champions"
      fields={[
        { name: 'name', label: 'Name', required: true },
        { name: 'title', label: 'Title', required: true },
        { name: 'lane', label: 'Lane', type: 'select', required: true, options: ['TOP', 'JUNGLE', 'MID', 'ADC', 'SUPPORT'].map((value) => ({ value, label: value })) },
        { name: 'tier', label: 'Tier', type: 'select', required: true, options: ['S', 'A', 'B', 'C'].map((value) => ({ value, label: value })) },
        { name: 'difficulty', label: 'Difficulty', type: 'select', options: ['low', 'medium', 'high'].map((value) => ({ value, label: value })) },
        { name: 'image_url', label: 'Image URL' },
        { name: 'description', label: 'Description', type: 'textarea' },
        { name: 'tags', label: 'Tags', type: 'select', mode: 'tags' },
      ]}
    />
  );
}

export default ChampionFormPage;
