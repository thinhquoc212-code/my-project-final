import paymentAdminApi from '../../api/paymentAdminApi';
import CrudListPage from '../../components/CrudListPage';

function PaymentListPage() {
  return <CrudListPage title="Thanh Toán" api={paymentAdminApi} columns={[['transaction_code', 'Mã GD'], ['order_code', 'Mã đơn'], ['username', 'Người dùng'], ['method', 'Phương thức'], ['amount', 'Số tiền'], ['status', 'Status'], ['paid_at', 'Thời gian'], ['note', 'Note']]} />;
}

export default PaymentListPage;
