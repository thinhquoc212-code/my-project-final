import { Button } from 'antd';
import { EyeOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import orderAdminApi from '../../api/orderAdminApi';
import CrudListPage from '../../components/CrudListPage';

function OrderListPage() {
  const navigate = useNavigate();
  return <CrudListPage title="Đơn Hàng" api={orderAdminApi} columns={[['order_code', 'Mã đơn'], ['username', 'Người mua'], ['course_title', 'Khoá học'], ['original_price', 'Giá gốc'], ['discount_amount', 'Giảm giá'], ['final_price', 'Thành tiền'], ['voucher_code', 'Voucher'], ['status', 'Status'], ['created_at', 'Ngày']]} extraActions={(row) => <Button icon={<EyeOutlined />} onClick={() => navigate(`/admin/orders/${row.id}`)} />} />;
}

export default OrderListPage;
