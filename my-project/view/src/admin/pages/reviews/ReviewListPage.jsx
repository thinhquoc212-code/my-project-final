import { Button, message, Space } from 'antd';
import reviewAdminApi from '../../api/reviewAdminApi';
import CrudListPage from '../../components/CrudListPage';

function ReviewListPage() {
  return <CrudListPage title="Đánh Giá" api={reviewAdminApi} columns={[['username', 'Người dùng'], ['course_title', 'Khoá học'], ['rating', 'Số sao'], ['comment', 'Nội dung'], ['status', 'Status'], ['created_at', 'Ngày']]} extraActions={(row, reload) => <Space><Button onClick={async () => { await reviewAdminApi.updateStatus(row.id, 'approved'); message.success('Đã duyệt'); reload(); }}>Duyệt</Button><Button danger onClick={async () => { await reviewAdminApi.updateStatus(row.id, 'rejected'); message.success('Đã từ chối'); reload(); }}>Từ chối</Button></Space>} />;
}

export default ReviewListPage;
