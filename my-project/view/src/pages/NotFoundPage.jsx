import { useNavigate } from 'react-router-dom';

function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <main style={{
      display: 'grid',
      minHeight: 'calc(100vh - 60px)',
      maxWidth: 'none',
      margin: 0,
      placeItems: 'center',
      padding: '80px 32px',
      background: '#0A0E1A',
      color: '#FFFFFF',
      textAlign: 'center',
    }}>
      <section>
        <h1>404 - Trang không tồn tại</h1>
        <button type="button" onClick={() => navigate('/')}>
          Về trang chủ
        </button>
      </section>
    </main>
  );
}

export default NotFoundPage;
