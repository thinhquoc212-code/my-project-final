import { Button, message } from 'antd';
import commentAdminApi from '../../api/commentAdminApi';
import CrudListPage from '../../components/CrudListPage';

function CommentListPage() {
  return <CrudListPage title="Bình Luận" api={commentAdminApi} columns={[['username', 'Người dùng'], ['course_title', 'Khoá học'], ['lesson_title', 'Bài học'], ['content', 'Nội dung'], ['status', 'Status'], ['created_at', 'Ngày']]} extraActions={(row, reload) => <Button onClick={async () => { await commentAdminApi.updateStatus(row.id, row.status === 'hidden' ? 'visible' : 'hidden'); message.success('Cập nhật bình luận'); reload(); }}>{row.status === 'hidden' ? 'Hiện' : 'Ẩn'}</Button>} />;
}

export default CommentListPage;
