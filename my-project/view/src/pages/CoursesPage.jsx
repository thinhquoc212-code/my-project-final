import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import courseApi from '../api/courseApi';
import CourseCard from '../components/CourseCard';
import FilterSidebar from '../components/FilterSidebar';
import styles from './CoursesPage.module.css';

const defaultFilters = {
  lane: '',
  difficulty: '',
  is_free: '',
  sort: 'popular',
};
const limit = 9;

function getInitialFilters(searchParams) {
  return {
    lane: searchParams.get('lane') || '',
    difficulty: searchParams.get('difficulty') || '',
    is_free: searchParams.get('is_free') || '',
    sort: searchParams.get('sort') || 'popular',
  };
}

function getInitialTab(isFree) {
  if (isFree === '1') return 'free';
  if (isFree === '0') return 'paid';
  return 'all';
}

function SkeletonCard() {
  return (
    <div className={styles.skeletonCard}>
      <div className={styles.skeletonThumb} />
      <div className={styles.skeletonBody}>
        <span style={{ width: '70%' }} />
        <span style={{ width: '90%' }} />
        <span style={{ width: '50%' }} />
        <span style={{ width: '82%' }} />
      </div>
    </div>
  );
}

function CoursesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [featuredCourses, setFeaturedCourses] = useState([]);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isSlideFading, setIsSlideFading] = useState(false);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [currentPage, setCurrentPage] = useState(Number(searchParams.get('page') || 1));
  const [isLoading, setIsLoading] = useState(false);
  const [filters, setFilters] = useState(() => getInitialFilters(searchParams));
  const [activeTab, setActiveTab] = useState(() => getInitialTab(searchParams.get('is_free') || ''));
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchCourses = useCallback(async () => {
    setIsLoading(true);

    try {
      const response = await courseApi.getFiltered({
        ...filters,
        page: currentPage,
        limit,
      });

      const nextCourses = response.data.data || [];
      setCourses((currentCourses) => (
        currentPage === 1 ? nextCourses : [...currentCourses, ...nextCourses]
      ));
      setTotal(response.data.total || 0);
      setTotalPages(response.data.totalPages || 1);
    } catch (error) {
      console.error('Cannot fetch courses:', error);
      toast.error('Unable to load courses');
      setCourses([]);
      setTotal(0);
      setTotalPages(1);
    } finally {
      setIsLoading(false);
    }
  }, [filters, currentPage]);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  useEffect(() => {
    let isMounted = true;

    async function fetchFeaturedCourses() {
      try {
        const response = await courseApi.getFiltered({
          sort: 'popular',
          page: 1,
          limit: 7,
        });

        if (isMounted) {
          setFeaturedCourses(response.data.data || []);
        }
      } catch (error) {
        console.error('Cannot fetch featured courses:', error);
      }
    }

    fetchFeaturedCourses();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (featuredCourses.length <= 1) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      changeSlide((activeSlide + 1) % featuredCourses.length);
    }, 10000);

    return () => window.clearInterval(timer);
  }, [activeSlide, featuredCourses.length]);

  useEffect(() => {
    const params = Object.fromEntries(
      Object.entries({
        ...filters,
        page: currentPage > 1 ? String(currentPage) : '',
      }).filter(([, value]) => value !== ''),
    );
    setSearchParams(params, { replace: true });
  }, [filters, currentPage, setSearchParams]);

  function updateFilters(nextFilters) {
    setFilters(nextFilters);
    setCurrentPage(1);
    setActiveTab(getInitialTab(nextFilters.is_free));
  }

  function resetFilters() {
    setFilters(defaultFilters);
    setActiveTab('all');
    setCurrentPage(1);
  }

  function updateTab(tab) {
    setActiveTab(tab);
    setCurrentPage(1);

    if (tab === 'free') {
      setFilters((current) => ({ ...current, is_free: '1' }));
      return;
    }

    if (tab === 'paid') {
      setFilters((current) => ({ ...current, is_free: '0' }));
      return;
    }

    setFilters((current) => ({ ...current, is_free: '' }));
  }

  function removeFilter(key) {
    const nextFilters = { ...filters, [key]: '' };
    updateFilters(nextFilters);
  }

  const activeFilterTags = useMemo(() => {
    const tags = [];
    if (filters.lane) tags.push(['lane', `Lane: ${filters.lane}`]);
    if (filters.difficulty) tags.push(['difficulty', `Difficulty: ${filters.difficulty}`]);
    if (filters.is_free) tags.push(['is_free', filters.is_free === '1' ? 'Free' : 'Paid']);
    return tags;
  }, [filters]);

  const featuredCourse = featuredCourses[activeSlide];
  const visibleCourses = useMemo(() => {
    const keyword = searchTerm.trim().toLowerCase();

    if (!keyword) {
      return courses;
    }

    return courses.filter((course) => [
      course.title,
      course.description,
      course.instructor,
      course.champion_focus,
      course.lane,
    ].some((value) => String(value || '').toLowerCase().includes(keyword)));
  }, [courses, searchTerm]);

  function changeSlide(nextSlide) {
    if (nextSlide === activeSlide || featuredCourses.length === 0) {
      return;
    }

    setIsSlideFading(true);
    window.setTimeout(() => {
      setActiveSlide(nextSlide);
      window.setTimeout(() => setIsSlideFading(false), 40);
    }, 220);
  }

  function showPreviousSlide() {
    changeSlide(activeSlide === 0 ? featuredCourses.length - 1 : activeSlide - 1);
  }

  function showNextSlide() {
    changeSlide((activeSlide + 1) % featuredCourses.length);
  }

  function loadMoreCourses() {
    if (!isLoading && currentPage < totalPages) {
      setCurrentPage((page) => page + 1);
    }
  }

  const sidebar = (
    <FilterSidebar
      filters={filters}
      onChange={updateFilters}
      onReset={resetFilters}
    />
  );

  return (
    <main className={styles.page}>
      <header className={styles.pageHeader}>
        <div className={styles.headerCopy}>
          <span>Mastery Library</span>
          <h1>League of Legends Course Library</h1>
          <p>Challenger lessons, role fundamentals and meta updates built for steady rank growth.</p>
        </div>
        <label className={styles.courseSearch}>
          <span>⌕</span>
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search skill or champion..."
          />
        </label>
      </header>

      <section className={styles.promoBanner}>
        {featuredCourse && (
          <>
            <button
              type="button"
              className={`${styles.slideArrow} ${styles.prevArrow}`}
              onClick={showPreviousSlide}
              aria-label="Previous course"
            >
              ◀
            </button>
            <div
              className={`${styles.slideCard} ${isSlideFading ? styles.slideFading : ''}`}
              style={{ '--slide-image': `url(${featuredCourse.thumbnail_url})` }}
            >
              <div className={styles.slideArtwork}>
                <span>{featuredCourse.updated_patch || '14.10'}</span>
                <strong>{featuredCourse.lane}</strong>
              </div>
              <div className={styles.slideContent}>
                <span>{featuredCourse.is_free ? 'Free Course' : 'Premium Course'}</span>
                <h1>{featuredCourse.title}</h1>
                <p>{featuredCourse.description}</p>
                <div>
                  <em>{featuredCourse.video_count} video</em>
                  <em>{Number(featuredCourse.duration_hours || 0).toFixed(1)}h</em>
                  <em>⭐ {Number(featuredCourse.rating || 0).toFixed(1)}</em>
                </div>
              </div>
              <button
                type="button"
                className={styles.watchButton}
                onClick={() => navigate(`/courses/${featuredCourse.id}`)}
              >
                View Course
              </button>
            </div>
            <button
              type="button"
              className={`${styles.slideArrow} ${styles.nextArrow}`}
              onClick={showNextSlide}
              aria-label="Next course"
            >
              ▶
            </button>
            <div className={styles.slideDots} aria-label="Choose featured course slide">
              {featuredCourses.map((course, index) => (
                <button
                  key={course.id}
                  type="button"
                  className={index === activeSlide ? styles.activeDot : ''}
                  onClick={() => changeSlide(index)}
                  aria-label={`Slide ${index + 1}`}
                />
              ))}
            </div>
          </>
        )}
        {!featuredCourse && (
          <div className={styles.slideCard}>
            <div className={styles.slideContent}>
              <span>Challenger Course Pass</span>
              <h1>Climb faster with a role-based learning path</h1>
              <p>Role-based mechanics, macro and champion mastery courses updated for the current meta.</p>
            </div>
          </div>
        )}
      </section>

      <section className={styles.courseControls}>
        <div className={styles.tabsRow}>
          <button
            type="button"
            className={activeTab === 'all' ? styles.activeAll : ''}
            onClick={() => updateTab('all')}
          >
            All
          </button>
          <button
            type="button"
            className={activeTab === 'free' ? styles.activeFree : ''}
            onClick={() => updateTab('free')}
          >
            Free
          </button>
          <button
            type="button"
            className={activeTab === 'paid' ? styles.activePaid : ''}
            onClick={() => updateTab('paid')}
          >
            Paid
          </button>
          <span>{total} courses</span>
        </div>
      </section>

      <div className={styles.layout}>
        <div className={styles.desktopSidebar}>{sidebar}</div>

        <section className={styles.content}>
          <div className={styles.listToolbar}>
            <span>Showing {visibleCourses.length} / {total} courses</span>
            <select
              value={filters.sort}
              onChange={(event) => updateFilters({ ...filters, sort: event.target.value })}
            >
              <option value="popular">Most Popular</option>
              <option value="newest">Newest</option>
              <option value="rating">Top Rated</option>
              <option value="free">Free First</option>
            </select>
          </div>

          {activeFilterTags.length > 0 && (
            <div className={styles.activeTags}>
              {activeFilterTags.map(([key, label]) => (
                <button key={key} type="button" onClick={() => removeFilter(key)}>
                  {label} ✕
                </button>
              ))}
            </div>
          )}

          {isLoading && courses.length === 0 ? (
            <div className={styles.grid}>
              {Array.from({ length: limit }).map((_, index) => <SkeletonCard key={index} />)}
            </div>
          ) : visibleCourses.length > 0 ? (
            <div className={styles.grid}>
              {visibleCourses.map((course) => <CourseCard key={course.id} course={course} />)}
            </div>
          ) : (
            <section className={styles.emptyState}>
              <div>🎮</div>
              <h3>No courses found</h3>
              <p>Try changing the filters or view all available courses.</p>
              <button type="button" onClick={resetFilters}>Clear Filters</button>
            </section>
          )}

          {currentPage < totalPages && (
            <footer className={styles.loadMoreWrap}>
              <button type="button" onClick={loadMoreCourses} disabled={isLoading}>
                {isLoading ? 'Loading...' : 'Load More Courses'}
              </button>
              <p>
                Showing {Math.min(courses.length, total)} of {total} courses
              </p>
            </footer>
          )}
        </section>
      </div>

      <button type="button" className={styles.filterFab} onClick={() => setIsDrawerOpen(true)}>
        Filters
      </button>
      {isDrawerOpen && (
        <div className={styles.drawerOverlay} onClick={() => setIsDrawerOpen(false)}>
          <div className={styles.drawer} onClick={(event) => event.stopPropagation()}>
            <button type="button" className={styles.closeDrawer} onClick={() => setIsDrawerOpen(false)}>
              ✕
            </button>
            {sidebar}
          </div>
        </div>
      )}
    </main>
  );
}

export default CoursesPage;
