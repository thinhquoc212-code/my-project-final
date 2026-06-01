import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import authApi from '../api/authApi';
import useAuthStore from '../store/useAuthStore';
import styles from './LoginPage.module.css';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function LoginPage() {
  const { login } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('login');
  const [showPassword, setShowPassword] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [registerForm, setRegisterForm] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  function updateLoginForm(event) {
    const { name, value } = event.target;
    setLoginForm((current) => ({ ...current, [name]: value }));
  }

  function updateRegisterForm(event) {
    const { name, value } = event.target;
    setRegisterForm((current) => ({ ...current, [name]: value }));
  }

  async function handleLogin(event) {
    event.preventDefault();
    setError('');
    setSuccess('');
    setIsSubmitting(true);

    try {
      const response = await authApi.login(loginForm);
      login({
        user: response.data.data.user,
        token: response.data.data.token,
      });

      const redirectTo = location.state?.from || '/';
      navigate(redirectTo, { replace: true });
    } catch (apiError) {
      setError(apiError.response?.data?.error || 'Login failed');
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleRegister(event) {
    event.preventDefault();
    setError('');
    setSuccess('');

    if (!emailPattern.test(registerForm.email)) {
      setError('Invalid email address');
      return;
    }

    if (registerForm.password.length < 6) {
      setError('Password must contain at least 6 characters');
      return;
    }

    if (registerForm.password !== registerForm.confirmPassword) {
      setError('Confirm password does not match');
      return;
    }

    setIsSubmitting(true);

    try {
      await authApi.register({
        username: registerForm.username,
        email: registerForm.email,
        password: registerForm.password,
      });
      setSuccess('Account created successfully. Please log in.');
      setActiveTab('login');
      setLoginForm({ email: registerForm.email, password: '' });
      setRegisterForm({
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
      });
    } catch (apiError) {
      setError(apiError.response?.data?.error || 'Registration failed');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className={styles.page}>
      <div className={styles.brandMark}>LoL Guide</div>
      <section className={styles.card}>
        <header className={styles.cardHeader}>
          <h1>Rift Access</h1>
          <p>League Academy Member Portal</p>
        </header>

        <div className={styles.tabs}>
          <button
            type="button"
            className={activeTab === 'login' ? styles.activeTab : ''}
            onClick={() => {
              setActiveTab('login');
              setError('');
              setSuccess('');
            }}
          >
            Login
          </button>
          <button
            type="button"
            className={activeTab === 'register' ? styles.activeTab : ''}
            onClick={() => {
              setActiveTab('register');
              setError('');
              setSuccess('');
            }}
          >
            Register
          </button>
        </div>

        {error && <p className={styles.error}>{error}</p>}
        {success && <p className={styles.success}>{success}</p>}

        {activeTab === 'login' ? (
          <form className={styles.form} onSubmit={handleLogin}>
            <button type="button" className={styles.socialButton}>
              <span>◈</span>
              Continue with Google
            </button>
            <button type="button" className={styles.riotButton}>
              <span>▣</span>
              Continue with Riot Games
            </button>
            <div className={styles.divider}><span>OR</span></div>
            <label>
              Email
              <input
                name="email"
                type="email"
                value={loginForm.email}
                onChange={updateLoginForm}
                placeholder="Enter your academy email"
                required
              />
            </label>
            <label>
              Password
              <div className={styles.passwordField}>
                <input
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={loginForm.password}
                  onChange={updateLoginForm}
                  placeholder="••••••••"
                  required
                />
                <button type="button" onClick={() => setShowPassword((value) => !value)}>
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </label>
            <div className={styles.formOptions}>
              <label>
                <input type="checkbox" />
                Remember login
              </label>
              <button type="button">Forgot password?</button>
            </div>
            <button type="submit" className={styles.submitButton} disabled={isSubmitting}>
              {isSubmitting ? 'Signing in...' : 'Start Journey  ▹'}
            </button>
            <button
              type="button"
              className={styles.textButton}
              onClick={() => setActiveTab('register')}
            >
              No account yet? Join the Academy
            </button>
          </form>
        ) : (
          <form className={styles.form} onSubmit={handleRegister}>
            <label>
              Username
              <input
                name="username"
                type="text"
                value={registerForm.username}
                onChange={updateRegisterForm}
                placeholder="Choose your summoner name"
                required
              />
            </label>
            <label>
              Email
              <input
                name="email"
                type="email"
                value={registerForm.email}
                onChange={updateRegisterForm}
                placeholder="you@example.com"
                required
              />
            </label>
            <label>
              Password
              <div className={styles.passwordField}>
                <input
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={registerForm.password}
                  onChange={updateRegisterForm}
                  placeholder="Minimum 6 characters"
                  required
                />
                <button type="button" onClick={() => setShowPassword((value) => !value)}>
                  {showPassword ? 'Hide' : 'Show'}
                </button>
              </div>
            </label>
            <label>
              Confirm Password
              <input
                name="confirmPassword"
                type={showPassword ? 'text' : 'password'}
                value={registerForm.confirmPassword}
                onChange={updateRegisterForm}
                placeholder="Repeat your password"
                required
              />
            </label>
            <button type="submit" className={styles.submitButton} disabled={isSubmitting}>
              {isSubmitting ? 'Creating account...' : 'Create Account  ▹'}
            </button>
            <button
              type="button"
              className={styles.textButton}
              onClick={() => setActiveTab('login')}
            >
              Already a member? Back to login
            </button>
          </form>
        )}
      </section>
      <footer className={styles.systemStatus}>
        <span><i /> Server Online</span>
        <span>♙ Encrypted Connection</span>
        <small>v2.4.0-master</small>
      </footer>
    </main>
  );
}

export default LoginPage;
