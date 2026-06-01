import { Badge, Button, Tooltip } from 'antd';
import { BookOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import championAdminApi from '../../api/championAdminApi';
import CrudListPage from '../../components/CrudListPage';

function ChampionListPage() {
  const navigate = useNavigate();

  return (
    <CrudListPage
      title="Tướng"
      api={championAdminApi}
      createPath="/admin/champions/create"
      editPath={(row) => `/admin/champions/${row.id}/edit`}
      columns={[
        ['image_url', 'Avatar'],
        ['name', 'Tên'],
        ['title', 'Title'],
        ['lane', 'Lane'],
        ['tier', 'Tier'],
        ['difficulty', 'Độ khó'],
        {
          title: 'Build Guide',
          dataIndex: 'has_build',
          render: (value) => (
            Number(value) === 1
              ? <Badge color="green" text="Có dữ liệu" />
              : <Badge color="red" text="Chưa có" />
          ),
        },
      ]}
      extraActions={(record) => (
        <Tooltip title="Quản lý Build Guide">
          <Button
            icon={<BookOutlined />}
            type="link"
            style={{ color: '#C89B3C' }}
            onClick={() => navigate(`/admin/champions/${record.id}/build-guide`)}
          />
        </Tooltip>
      )}
      visibilityAction={championAdminApi.updateVisibility}
    />
  );
}

export default ChampionListPage;
