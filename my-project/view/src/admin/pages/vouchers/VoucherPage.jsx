import voucherAdminApi from '../../api/voucherAdminApi';
import CrudListPage from '../../components/CrudListPage';

function VoucherPage() {
  return <CrudListPage title="Voucher" api={voucherAdminApi} columns={[['code', 'Mã code'], ['type', 'Loại'], ['value', 'Giá trị'], ['min_order', 'Đơn tối thiểu'], ['used_count', 'Đã dùng'], ['max_uses', 'Tổng'], ['is_active', 'Active'], ['created_at', 'Ngày tạo']]} />;
}

export default VoucherPage;
