import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import useAuthStore from '../store/useAuthStore';
import SearchBar from './SearchBar';
import styles from './Header.module.css';

function Header() {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  function handleLogout() {
    logout();
    setIsUserMenuOpen(false);
    navigate('/');
  }

  const username = user?.username || user?.name || '';
  const avatarLetter = username.charAt(0).toUpperCase();

  function navigateToChampion(champion) {
    const slug = encodeURIComponent(champion.name.toLowerCase().replace(/\s+/g, '-').replace(/'/g, ''));
    navigate(`/champion/${slug}?lane=${champion.lane}`);
  }

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <Link to="/" className={styles.logo}>LoL Guide</Link>
        <div className={styles.searchWrap}>
          <SearchBar
            size="small"
            placeholder="Tìm tướng..."
            onSelectChampion={navigateToChampion}
          />
        </div>
      </div>

      <nav className={styles.nav}>
        <NavLink to="/about" className={styles.navLink}>About Us</NavLink>
        <NavLink to="/courses" className={styles.navLink}>Courses</NavLink>
        <NavLink to="/blog" className={styles.navLink}>Blog</NavLink>
        {user ? (
          <div className={styles.userMenu}>
            <button
              type="button"
              className={styles.userButton}
              onClick={() => setIsUserMenuOpen((value) => !value)}
            >
              <span className={styles.avatar}>{avatarLetter}</span>
              <span>{username}</span>
            </button>
            {isUserMenuOpen && (
              <div className={styles.menuDropdown}>
                <button type="button" onClick={() => { setIsUserMenuOpen(false); navigate('/profile'); }}>
                  Hồ sơ cá nhân
                </button>
                <button type="button" onClick={() => navigate('/my-courses')}>
                  Khoá học của tôi
                </button>
                <button type="button" onClick={handleLogout}>
                  Đăng xuất
                </button>
              </div>
            )}
          </div>
        ) : (
          <button
            type="button"
            className={styles.loginButton}
            onClick={() => navigate('/login')}
          >
            Login
          </button>
        )}
      </nav>
    </header>
  );
}

export default Header;
