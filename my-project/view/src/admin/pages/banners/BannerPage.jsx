import bannerAdminApi from '../../api/bannerAdminApi';
import CrudListPage from '../../components/CrudListPage';

function BannerPage() {
  return <CrudListPage title="Banner" api={bannerAdminApi} columns={[['image_url', 'Ảnh'], ['title', 'Title'], ['link_url', 'Link'], ['position', 'Position'], ['sort_order', 'Sort'], ['is_active', 'Active']]} />;
}

export default BannerPage;
