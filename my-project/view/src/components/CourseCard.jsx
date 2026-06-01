import { memo, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import useAuthStore from '../store/useAuthStore';
import styles from './CourseCard.module.css';

const fallbackCourseImage = 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Ahri_0.jpg';

const difficultyLabels = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
};

function formatPrice(price) {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(Number(price || 0));
}

function getChampionIcon(name) {
  const championId = String(name || 'Ahri').replace(/[^a-zA-Z0-9]/g, '');
  return `https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/${championId}.png`;
}

function parseTags(tags) {
  if (Array.isArray(tags)) {
    return tags;
  }

  try {
    return JSON.parse(tags || '[]');
  } catch {
    return [];
  }
}

function CourseCard({ course }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuthStore();
  const [imageSrc, setImageSrc] = useState(course.thumbnail_url || fallbackCourseImage);
  const tags = useMemo(() => parseTags(course.tags), [course.tags]);
  const isFree = Number(course.is_free) === 1;

  function handleAction(event) {
    event.stopPropagation();

    if (isFree) {
      navigate(`/courses/${course.id}`);
      return;
    }

    if (!user) {
      navigate('/login', { state: { from: `/courses/${course.id}/payment` || location.pathname } });
      return;
    }

    navigate(`/courses/${course.id}/payment`);
  }

  return (
    <article className={styles.card} onClick={() => navigate(`/courses/${course.id}`)}>
      <div className={styles.thumbnailWrap}>
        <img
          src={imageSrc}
          alt={course.title}
          loading="lazy"
          onError={() => setImageSrc(fallbackCourseImage)}
        />
        <div className={styles.overlay} />
        <div className={styles.badges}>
          {Number(course.is_new) === 1 && <span className={styles.newBadge}>New</span>}
          {Number(course.is_popular) === 1 && <span className={styles.popularBadge}>🔥 Popular</span>}
          {isFree && <span className={styles.freeBadge}>Free</span>}
        </div>
        <span className={`${styles.difficultyBadge} ${styles[course.difficulty]}`}>
          {difficultyLabels[course.difficulty] || course.difficulty}
        </span>
        <span className={styles.patchBadge}>Patch {course.updated_patch || '14.10'}</span>
      </div>

      <div className={styles.body}>
        <div className={styles.championRow}>
          <img src={getChampionIcon(course.champion_focus)} alt={course.champion_focus} />
          <span>{course.champion_focus}</span>
          <b>•</b>
          <em>{course.lane}</em>
        </div>

        <h3>{course.title}</h3>
        <p className={styles.instructor}>👤 {course.instructor}</p>

        <div className={styles.stats}>
          <span>📹 {course.video_count || 0} video</span>
          <span>⏱ {Number(course.duration_hours || 0).toFixed(1)}h</span>
          <span>⭐ {Number(course.rating || 0).toFixed(1)} ({course.rating_count || 0})</span>
        </div>

        {tags.length > 0 && (
          <div className={styles.tags}>
            {tags.map((tag) => <span key={tag}>{tag}</span>)}
          </div>
        )}

        <div className={styles.divider} />

        <div className={styles.footer}>
          <strong className={isFree ? styles.freePrice : ''}>
            {isFree ? 'Free' : formatPrice(course.price)}
          </strong>
          <button
            type="button"
            className={isFree ? styles.learnButton : styles.enrollButton}
            onClick={handleAction}
          >
            {isFree ? 'Start Learning →' : 'Enroll Now'}
          </button>
        </div>
      </div>
    </article>
  );
}

export default memo(CourseCard);
