import { Button, message, Select, Space, Tag } from 'antd';
import { EyeOutlined, UnorderedListOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import courseAdminApi from '../../api/courseAdminApi';
import CrudListPage from '../../components/CrudListPage';

const statusOptions = [
  { value: 'published', label: 'Hiển thị' },
  { value: 'draft', label: 'Bản nháp' },
  { value: 'hidden', label: 'Ẩn' },
];

function CourseListPage() {
  const navigate = useNavigate();
  return (
    <CrudListPage
      title="Khoá Học"
      api={courseAdminApi}
      createPath="/admin/courses/create"
      editPath={(row) => `/admin/courses/${row.id}/edit`}
      columns={[
        ['thumbnail_url', 'Thumbnail'],
        ['title', 'Tên'],
        ['instructor_name', 'Giảng viên'],
        ['price', 'Giá'],
        ['sales', 'Lượt mua'],
        ['status', 'Status'],
      ]}
      extraActions={(row, reload) => (
        <Space>
          <Select
            value={row.status || 'published'}
            style={{ width: 120 }}
            options={statusOptions}
            optionRender={(option) => {
              const color = option.value === 'published' ? 'green' : option.value === 'draft' ? 'gold' : 'red';
              return <Tag color={color}>{option.label}</Tag>;
            }}
            onClick={(event) => event.stopPropagation()}
            onChange={async (status) => {
              try {
                await courseAdminApi.updateStatus(row.id, status);
                message.success(status === 'hidden' ? 'Đã ẩn khóa học khỏi website' : 'Đã cập nhật trạng thái khóa học');
                reload();
              } catch (error) {
                message.error(error.response?.data?.error || 'Không thể cập nhật trạng thái');
              }
            }}
          />
          <Button icon={<EyeOutlined />} onClick={() => window.open(`/courses/${row.id}`, '_blank')} />
          <Button icon={<UnorderedListOutlined />} onClick={() => navigate(`/admin/courses/${row.id}/lessons`)} />
        </Space>
      )}
    />
  );
}

export default CourseListPage;
