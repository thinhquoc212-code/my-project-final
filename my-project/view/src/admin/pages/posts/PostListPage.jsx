import { message, Switch, Tag } from 'antd';
import postAdminApi from '../../api/postAdminApi';
import CrudListPage from '../../components/CrudListPage';

function PostListPage() {
  return (
    <CrudListPage
      title="Bài Viết"
      api={postAdminApi}
      createPath="/admin/posts/create"
      editPath={(row) => `/admin/posts/${row.id}/edit`}
      columns={[
        ['thumbnail_url', 'Thumbnail'],
        ['title', 'Tiêu đề'],
        ['category_name', 'Danh mục'],
        ['author_name', 'Tác giả'],
        ['views', 'Lượt xem'],
        ['status', 'Status'],
        {
          title: 'Nổi bật',
          dataIndex: 'is_featured',
          render: (value, record, load) => (
            <Switch
              checked={Number(value) === 1}
              checkedChildren="ON"
              unCheckedChildren="OFF"
              disabled={record.status !== 'published'}
              onChange={async (checked) => {
                await postAdminApi.setFeatured(record.id, checked ? 1 : 0);
                message.success(checked ? 'Đã chọn bài viết nổi bật' : 'Đã bỏ bài viết nổi bật');
                load?.();
              }}
            />
          ),
        },
        {
          title: 'Vị trí Blog',
          dataIndex: 'is_featured',
          render: (value) => Number(value) === 1 ? <Tag color="cyan">Khung lớn</Tag> : <Tag>Danh sách</Tag>,
        },
        ['created_at', 'Ngày tạo'],
      ]}
    />
  );
}

export default PostListPage;
