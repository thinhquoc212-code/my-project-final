import { Popconfirm } from 'antd';

function ConfirmDeleteModal({ children, onConfirm }) {
  return (
    <Popconfirm title="Xác nhận xoá?" okText="Xoá" cancelText="Huỷ" onConfirm={onConfirm}>
      {children}
    </Popconfirm>
  );
}

export default ConfirmDeleteModal;
