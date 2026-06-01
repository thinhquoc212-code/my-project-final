import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import userApi from '../api/userApi';
import styles from './MyCoursesPage.module.css';

function MyCoursesPage() {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let ignore = false;

    async function fetchMyCourses() {
      setIsLoading(true);
      try {
        const response = await userApi.getMyCourses();
        if (!ignore) setCourses(response.data.data || []);
      } catch {
        if (!ignore) setCourses([]);
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }

    fetchMyCourses();

    return () => {
      ignore = true;
    };
  }, []);

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <span>Mastery Library</span>
        <h1>Khóa học của tôi</h1>
        <p>Theo dõi các khóa đã mở khóa và tiếp tục học từ dashboard cá nhân.</p>
      </header>

      {isLoading ? (
        <section className={styles.grid}>
          {Array.from({ length: 4 }).map((_, index) => <div key={index} className={styles.skeleton} />)}
        </section>
      ) : courses.length ? (
        <section className={styles.grid}>
          {courses.map((course) => (
            <article key={course.id} className={styles.card}>
              <img src={course.thumbnail_url} alt={course.title} />
              <div>
                <span>{course.lane} • Patch {course.updated_patch || '14.10'}</span>
                <h2>{course.title}</h2>
                <p>{course.description}</p>
                <button type="button" onClick={() => navigate(`/courses/${course.id}`)}>
                  Vào học
                </button>
              </div>
            </article>
          ))}
        </section>
      ) : (
        <section className={styles.empty}>
          <h2>Chưa có khóa học nào</h2>
          <p>Khám phá thư viện khóa học và mở khóa lộ trình phù hợp với lane của bạn.</p>
          <button type="button" onClick={() => navigate('/courses')}>Xem khóa học</button>
        </section>
      )}
    </main>
  );
}

export default MyCoursesPage;
