import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import courseApi from '../api/courseApi';
import useAuthStore from '../store/useAuthStore';
import styles from './CourseDetailPage.module.css';

function formatPrice(price) {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(Number(price || 0));
}

function extractYoutubeEmbed(url) {
  if (!url) return '';

  const match = String(url).match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&?/]+)/);
  return match ? `https://www.youtube.com/embed/${match[1]}` : '';
}

function formatViews(views) {
  const value = Number(views || 0);
  return value >= 1000 ? `${(value / 1000).toFixed(1)}K` : `${value}K`;
}

function parseTags(tags) {
  if (Array.isArray(tags)) return tags;

  try {
    return JSON.parse(tags || '[]');
  } catch {
    return [];
  }
}

function CourseDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const playerRef = useRef(null);
  const user = useAuthStore((state) => state.user);
  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [comments, setComments] = useState([]);
  const [myReview, setMyReview] = useState(null);
  const [hasAccess, setHasAccess] = useState(false);
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [activeTab, setActiveTab] = useState('reviews');
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [lessonQuery, setLessonQuery] = useState('');
  const [isLessonDrawerOpen, setIsLessonDrawerOpen] = useState(false);
  const [isReviewFormOpen, setIsReviewFormOpen] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [commentText, setCommentText] = useState('');

  useEffect(() => {
    let ignore = false;

    async function fetchDetail() {
      setIsLoading(true);
      setError('');

      try {
        const response = await courseApi.getDetail(id);
        const data = response.data.data;

        if (ignore) return;

        setCourse(data.course);
        setLessons(data.lessons || []);
        setReviews(data.reviews || []);
        setComments(data.comments || []);
        setHasAccess(Boolean(data.hasAccess));
        setSelectedLesson((data.lessons || [])[0] || null);
      } catch (requestError) {
        console.error('Cannot fetch course detail:', requestError);
        if (!ignore) {
          setError('Course not found');
        }
      } finally {
        if (!ignore) {
          setIsLoading(false);
        }
      }
    }

    fetchDetail();

    return () => {
      ignore = true;
    };
  }, [id]);

  useEffect(() => {
    if (!user) {
      setMyReview(null);
      return undefined;
    }

    let ignore = false;

    async function fetchMyReview() {
      try {
        const response = await courseApi.getMyReview(id);
        if (!ignore) {
          setMyReview(response.data.data || null);
        }
      } catch {
        if (!ignore) setMyReview(null);
      }
    }

    fetchMyReview();

    return () => {
      ignore = true;
    };
  }, [id, user]);

  const filteredLessons = useMemo(() => {
    const query = lessonQuery.trim().toLowerCase();

    if (!query) return lessons;

    return lessons.filter((lesson) => lesson.title.toLowerCase().includes(query));
  }, [lessonQuery, lessons]);

  const previewCount = lessons.filter((lesson) => Number(lesson.is_preview) === 1).length;
  const canWatchSelectedLesson = hasAccess || Number(selectedLesson?.is_preview) === 1;
  const youtubeEmbed = extractYoutubeEmbed(selectedLesson?.video_url);
  const courseTags = useMemo(() => parseTags(course?.tags), [course?.tags]);
  const totalMinutes = lessons.reduce((sum, lesson) => {
    const [minutes = 0] = String(lesson.duration || '').split(':').map(Number);
    return sum + (Number.isFinite(minutes) ? minutes : 0);
  }, 0);
  const displayDuration = totalMinutes > 0
    ? `${totalMinutes} MIN`
    : `${Number(course?.duration_hours || 0).toFixed(1)}H`;
  const difficultyLabel = {
    beginner: 'BEGINNER',
    intermediate: 'INTERMEDIATE',
    advanced: 'ADVANCED',
  }[course?.difficulty] || String(course?.difficulty || 'COURSE').toUpperCase();
  const progressPercent = hasAccess ? 25 : 0;

  function handleLessonClick(lesson) {
    if (hasAccess || Number(lesson.is_preview) === 1) {
      setSelectedLesson(lesson);
      setIsLessonDrawerOpen(false);
      playerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    navigate(`/courses/${id}/payment`);
  }

  async function handleReviewSubmit(event) {
    event.preventDefault();

    if (!user) {
      toast.error('Please log in to write a review');
      navigate('/login', { state: { from: `/courses/${id}` } });
      return;
    }

    try {
      const response = await courseApi.addReview(id, {
        rating: reviewRating,
        comment: reviewComment,
      });
      const nextReview = response.data.data;
      setMyReview(nextReview);
      setReviewComment('');
      setIsReviewFormOpen(false);
      toast.success('Review submitted and waiting for admin approval');
    } catch (requestError) {
      toast.error(requestError.response?.data?.error || 'Unable to submit review');
    }
  }

  async function handleCommentSubmit(event) {
    event.preventDefault();

    if (!user) {
      navigate('/login', { state: { from: `/courses/${id}` } });
      return;
    }

    try {
      const response = await courseApi.addComment(id, {
        content: commentText,
        lesson_id: selectedLesson?.id,
      });
      setComments((current) => [response.data.data, ...current]);
      setCommentText('');
      toast.success('Comment posted');
    } catch (requestError) {
      toast.error(requestError.response?.data?.error || 'Unable to post comment');
    }
  }

  if (isLoading) {
    return (
      <main className={styles.page}>
        <div className={styles.skeletonHero} />
        <div className={styles.skeletonLayout}>
          <div />
          <aside />
        </div>
      </main>
    );
  }

  if (error || !course) {
    return (
      <main className={styles.page}>
        <div className={styles.errorState}>
          <h1>{error || 'Course not found'}</h1>
          <button type="button" onClick={() => navigate('/courses')}>Back to Courses</button>
        </div>
      </main>
    );
  }

  const lessonList = (
    <>
      <div className={styles.sidebarHeader}>
        <span />
        <strong>{course.title}</strong>
      </div>
      <div className={styles.lessonSearch}>
        <input
          value={lessonQuery}
          onChange={(event) => setLessonQuery(event.target.value)}
          placeholder="Search lessons..."
        />
      </div>
      <div className={styles.lessons}>
        {filteredLessons.map((lesson) => {
          const active = selectedLesson?.id === lesson.id;
          const unlocked = hasAccess || Number(lesson.is_preview) === 1;

          return (
            <button
              key={lesson.id}
              type="button"
              className={`${styles.lessonItem} ${active ? styles.activeLesson : ''}`}
              onClick={() => handleLessonClick(lesson)}
            >
              <span className={styles.episode}>
                <small>EP</small>
                {String(lesson.episode_number).padStart(2, '0')}
              </span>
              <span className={styles.lessonText}>
                <strong>{lesson.title}</strong>
                <em>{lesson.description}</em>
                <b>
                  <span>{lesson.duration}</span>
                  <span>{Number(lesson.rating || 0).toFixed(1)}</span>
                  <span>{formatViews(lesson.views)} Views</span>
                </b>
              </span>
              <span className={styles.lessonAction}>
                <i>{unlocked ? '▶' : '🔒'}</i>
                <small><span style={{ width: active ? '100%' : '0%' }} /></small>
              </span>
            </button>
          );
        })}
      </div>
    </>
  );

  const curriculumList = (
    <div className={styles.curriculumList}>
      {lessons.slice(0, 6).map((lesson, index) => {
        const active = selectedLesson?.id === lesson.id;
        const unlocked = hasAccess || Number(lesson.is_preview) === 1;

        return (
          <button
            key={lesson.id}
            type="button"
            className={`${styles.curriculumItem} ${active ? styles.currentCurriculumItem : ''}`}
            onClick={() => handleLessonClick(lesson)}
          >
            <span>{unlocked ? (active ? '✓' : '▶') : '▣'}</span>
            <div>
              <strong>{lesson.title}</strong>
              <small>{lesson.duration || '08:20'} {active ? '• Watching' : ''}</small>
            </div>
            <em>{String(index + 1).padStart(2, '0')}</em>
          </button>
        );
      })}
    </div>
  );

  return (
    <main className={styles.page}>
      <nav className={styles.breadcrumb}>
        <Link to="/courses">Courses</Link>
        <span>›</span>
        <strong>{course.title}</strong>
      </nav>

      <div className={styles.layout}>
        <section className={styles.content}>
          <div ref={playerRef} className={styles.playerWrap}>
            {canWatchSelectedLesson ? (
              <div className={styles.player}>
                {youtubeEmbed ? (
                  <iframe src={youtubeEmbed} title={selectedLesson?.title} allowFullScreen />
                ) : selectedLesson?.video_url ? (
                  <video src={selectedLesson.video_url} controls />
                ) : (
                  <div className={styles.videoPlaceholder}>
                    <span>▶</span>
                    <p>Video: {selectedLesson?.title || course.title}</p>
                  </div>
                )}
              </div>
            ) : (
              <div
                className={styles.paywall}
                style={{ backgroundImage: `linear-gradient(rgba(0,0,0,.76), rgba(0,0,0,.82)), url(${course.thumbnail_url})` }}
              >
                <span>🔒</span>
                <h2>Premium Course</h2>
                <p>Enroll to unlock all {lessons.length} lessons</p>
                <strong>{formatPrice(course.price)}</strong>
                <button type="button" onClick={() => navigate(`/courses/${id}/payment`)}>
                  Enroll Now →
                </button>
                <small>🔓 {previewCount} free preview lessons</small>
              </div>
            )}
          </div>

          <section className={styles.courseIntro}>
            <div className={styles.tagRow}>
              <span>{difficultyLabel}</span>
              <span>{course.lane || 'ROLE'} ROLE</span>
              {courseTags.slice(0, 2).map((tag) => <span key={tag}>{tag}</span>)}
              <strong>★ {Number(course.avg_rating || course.rating || 0).toFixed(1)} ({course.review_count || course.rating_count || 0} REVIEWS)</strong>
            </div>

            <h1>{course.title}</h1>
            <p>{course.description}</p>

            <div className={styles.metaRow}>
              <span>◷ {displayDuration}</span>
              <span>▤ {lessons.length || course.lesson_count || course.video_count || 0} LESSONS</span>
              <span>↗ LEVEL: {difficultyLabel}</span>
            </div>
          </section>

          <button
            type="button"
            className={styles.mobileLessonButton}
            onClick={() => setIsLessonDrawerOpen(true)}
          >
            Open Curriculum ☰
          </button>

          <section className={styles.instructorCard}>
            <img src={course.thumbnail_url} alt={course.instructor} />
            <div>
              <small>Lead Instructor</small>
              <strong>{course.instructor}</strong>
              <p>Challenger-level coaching with practical drills, matchup notes and repeatable in-game decision systems.</p>
            </div>
            <button type="button" onClick={() => setActiveTab('reviews')}>View Reviews</button>
          </section>

          <section className={styles.tabsPanel}>
            <div className={styles.tabs}>
              <button
                type="button"
                className={activeTab === 'reviews' ? styles.activeTab : ''}
                onClick={() => setActiveTab('reviews')}
              >
                REVIEWS {reviews.length}
              </button>
              <button
                type="button"
                className={activeTab === 'comments' ? styles.activeTab : ''}
                onClick={() => setActiveTab('comments')}
              >
                COMMENTS {comments.length}
              </button>
            </div>

            {activeTab === 'reviews' ? (
              <div className={styles.reviews}>
                {myReview && myReview.status !== 'approved' && (
                  <article className={styles.reviewItem}>
                    <div>
                      <strong>{Number(myReview.rating).toFixed(1)}</strong>
                      <span>{myReview.username || user?.username}</span>
                      <small>Pending approval</small>
                    </div>
                    <p>{myReview.comment}</p>
                  </article>
                )}
                {reviews.slice(0, 5).map((review) => (
                  <article key={review.id} className={styles.reviewItem}>
                    <div>
                      <strong>{Number(review.rating).toFixed(1)}</strong>
                      <span>{review.username}</span>
                      <small>★★★★★</small>
                    </div>
                    <p className={!hasAccess && !user ? styles.blurredText : ''}>{review.comment}</p>
                  </article>
                ))}

                <div className={styles.conversation}>
                  <img src={course.thumbnail_url} alt="" />
                  <div>
                    <strong>JOIN THE DISCUSSION AND SHARE YOUR TAKEAWAYS</strong>
                    <button type="button" onClick={() => setIsReviewFormOpen((value) => !value)}>
                      WRITE REVIEW
                    </button>
                  </div>
                </div>

                {isReviewFormOpen && (
                  <form className={styles.form} onSubmit={handleReviewSubmit}>
                    <div className={styles.ratingPicker}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          className={star <= reviewRating ? styles.starActive : ''}
                          onClick={() => setReviewRating(star)}
                        >
                          ★
                        </button>
                      ))}
                    </div>
                    <textarea
                      value={reviewComment}
                      onChange={(event) => setReviewComment(event.target.value)}
                      placeholder="Share your learning experience..."
                    />
                    <button type="submit">Submit Review</button>
                  </form>
                )}
              </div>
            ) : (
              <div className={styles.comments}>
                {comments.map((comment) => (
                  <article key={comment.id} className={styles.commentItem}>
                    <span>{comment.username?.charAt(0)?.toUpperCase() || 'U'}</span>
                    <div>
                      <strong>{comment.username}</strong>
                      <p>{comment.content}</p>
                      <small>{new Date(comment.created_at).toLocaleString('vi-VN')}</small>
                    </div>
                  </article>
                ))}

                <form className={styles.commentForm} onSubmit={handleCommentSubmit}>
                  <textarea
                    value={commentText}
                    disabled={!user}
                    onClick={() => {
                      if (!user) navigate('/login', { state: { from: `/courses/${id}` } });
                    }}
                    onChange={(event) => setCommentText(event.target.value)}
                    placeholder={user ? 'Write your comment...' : 'Log in to comment...'}
                  />
                  <button type="submit" disabled={!user}>Send</button>
                </form>
              </div>
            )}
          </section>
        </section>

        <aside className={styles.sidebar}>
          <section className={styles.ctaCard}>
            <h2>Ready to start?</h2>
            <p>Continue your climb with a complete learning path for this course.</p>
            <button
              type="button"
              onClick={() => {
                if (hasAccess || Number(course.is_free) === 1) {
                  setSelectedLesson(lessons[0] || selectedLesson);
                  playerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  return;
                }
                navigate(`/courses/${id}/payment`);
              }}
            >
              {hasAccess || Number(course.is_free) === 1 ? 'Start Learning' : 'Enroll Now'}
            </button>
            <small>♙ Certificate of completion included</small>
          </section>

          <section className={styles.curriculumCard}>
            <header>
              <h3>Course Path</h3>
              <span>{progressPercent}% Complete</span>
            </header>
            {curriculumList}
            {lessons.length > 6 && (
              <button type="button" className={styles.showAllLessons} onClick={() => setIsLessonDrawerOpen(true)}>
                View all lessons
              </button>
            )}
          </section>

          <section className={styles.resourcesCard}>
            <h3>Course Resources</h3>
            <a href={course.thumbnail_url} target="_blank" rel="noreferrer">▣ Champion matchup sheet</a>
            <a href={course.thumbnail_url} target="_blank" rel="noreferrer">▣ Practice checklist</a>
          </section>
        </aside>
      </div>

      {isLessonDrawerOpen && (
        <div className={styles.drawerOverlay} onClick={() => setIsLessonDrawerOpen(false)}>
          <aside className={styles.drawer} onClick={(event) => event.stopPropagation()}>
            <button type="button" className={styles.closeDrawer} onClick={() => setIsLessonDrawerOpen(false)}>
              ×
            </button>
            {lessonList}
          </aside>
        </div>
      )}
    </main>
  );
}

export default CourseDetailPage;
