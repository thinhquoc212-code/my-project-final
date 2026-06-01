import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import userApi from '../api/userApi';
import styles from './ProfilePage.module.css';

function ProfilePage() {
  const [form, setForm] = useState({ username: '', email: '', avatar_url: '' });
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    async function fetchProfile() {
      try {
        const response = await userApi.getProfile();
        const user = response.data.data;
        setForm({
          username: user.username || '',
          email: user.email || '',
          avatar_url: user.avatar_url || '',
        });
      } catch (error) {
        toast.error(error.response?.data?.error || 'Không thể tải hồ sơ');
      }
    }

    fetchProfile();
  }, []);

  async function submit(event) {
    event.preventDefault();
    setIsSaving(true);
    try {
      await userApi.updateProfile(form);
      toast.success('Đã cập nhật hồ sơ');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Không thể cập nhật hồ sơ');
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <main className={styles.page}>
      <form className={styles.card} onSubmit={submit}>
        <h1>Hồ sơ cá nhân</h1>
        <label>
          Tên hiển thị
          <input value={form.username} onChange={(event) => setForm({ ...form, username: event.target.value })} />
        </label>
        <label>
          Email
          <input value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} />
        </label>
        <label>
          Avatar URL
          <input value={form.avatar_url} onChange={(event) => setForm({ ...form, avatar_url: event.target.value })} />
        </label>
        <button type="submit" disabled={isSaving}>{isSaving ? 'Đang lưu...' : 'Lưu thay đổi'}</button>
      </form>
    </main>
  );
}

export default ProfilePage;
