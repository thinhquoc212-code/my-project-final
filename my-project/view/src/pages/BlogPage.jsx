import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import postApi from '../api/postApi';
import postCategoryApi from '../api/postCategoryApi';
import styles from './BlogPage.module.css';

function stripHtml(content) {
  return String(content || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
}

function formatViews(views) {
  const value = Number(views || 0);
  return value >= 1000 ? `${(value / 1000).toFixed(1)}K` : value.toLocaleString('en-US');
}

function BlogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [posts, setPosts] = useState([]);
  const [selectedFeaturedPost, setSelectedFeaturedPost] = useState(null);
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortMode, setSortMode] = useState('newest');
  const categoryId = searchParams.get('category_id') || '';

  useEffect(() => {
    async function fetchCategories() {
      try {
        const response = await postCategoryApi.getAll();
        setCategories(response.data.data || []);
      } catch (error) {
        console.error('Cannot fetch post categories:', error);
      }
    }

    fetchCategories();
  }, []);

  useEffect(() => {
    let ignore = false;

    async function fetchPosts() {
      setIsLoading(true);
      try {
        const [postsResponse, featuredResponse] = await Promise.all([
          postApi.getAll({ category_id: categoryId || undefined }),
          postApi.getFeatured(),
        ]);
        if (!ignore) {
          setPosts(postsResponse.data.data || []);
          setSelectedFeaturedPost(featuredResponse.data.data || null);
        }
      } catch (error) {
        console.error('Cannot fetch posts:', error);
        if (!ignore) setPosts([]);
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }

    fetchPosts();

    return () => {
      ignore = true;
    };
  }, [categoryId]);

  function selectCategory(nextCategoryId) {
    setSearchParams(nextCategoryId ? { category_id: nextCategoryId } : {});
  }

  const visiblePosts = useMemo(() => {
    const keyword = searchTerm.trim().toLowerCase();
    const nextPosts = posts.filter((post) => {
      if (!keyword) return true;
      return [
        post.title,
        post.content,
        post.category_name,
      ].some((value) => String(value || '').toLowerCase().includes(keyword));
    });

    if (sortMode === 'hot') {
      return [...nextPosts].sort((a, b) => Number(b.views || 0) - Number(a.views || 0));
    }

    return nextPosts;
  }, [posts, searchTerm, sortMode]);

  const topPosts = useMemo(
    () => [...posts].sort((a, b) => Number(b.views || 0) - Number(a.views || 0)).slice(0, 5),
    [posts],
  );

  const featuredPost = selectedFeaturedPost || visiblePosts.find((post) => Number(post.is_featured) === 1) || visiblePosts[2] || visiblePosts[0];
  const discussionPosts = visiblePosts.filter((post) => post.id !== featuredPost?.id);

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <div>
          <span>Community Hub</span>
          <h1>LoL Guide Community</h1>
          <p>Meta discussion, coaching notes and community guides from players climbing the Rift.</p>
        </div>
      </header>

      <nav className={styles.categories}>
        <button type="button" className={!categoryId ? styles.active : ''} onClick={() => selectCategory('')}>
          All Topics
        </button>
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            className={String(category.id) === categoryId ? styles.active : ''}
            onClick={() => selectCategory(String(category.id))}
          >
            {category.name}
          </button>
        ))}
      </nav>

      <section className={styles.shell}>
        <div className={styles.feed}>
          <div className={styles.feedHeader}>
            <h2>Trending Discussions</h2>
            <div>
              <button
                type="button"
                className={sortMode === 'newest' ? styles.activeSort : ''}
                onClick={() => setSortMode('newest')}
              >
                Newest
              </button>
              <button
                type="button"
                className={sortMode === 'hot' ? styles.activeSort : ''}
                onClick={() => setSortMode('hot')}
              >
                Hottest
              </button>
            </div>
          </div>

          {isLoading ? (
            <div className={styles.feedStack}>
              {Array.from({ length: 4 }).map((_, index) => <div key={index} className={styles.skeleton} />)}
            </div>
          ) : visiblePosts.length ? (
            <div className={styles.feedStack}>
              {discussionPosts.slice(0, 4).map((post, index) => (
                <Link key={post.id} to={`/blog/${post.slug}`} className={styles.discussionCard}>
                  <img src={post.thumbnail_url || '/images/course-default.jpg'} alt="" />
                  <div>
                    <span>{post.category_name || 'Guide'} • {index + 2}h ago</span>
                    <h3>{post.title}</h3>
                    <p>{stripHtml(post.content).slice(0, 130)}...</p>
                    <small>♡ {formatViews(post.views)} views</small>
                  </div>
                  <em>↗</em>
                </Link>
              ))}

              {featuredPost && (
                <Link to={`/blog/${featuredPost.slug}`} className={styles.featuredCard}>
                  <img src={featuredPost.thumbnail_url || '/images/course-default.jpg'} alt="" />
                  <div>
                    <span>Featured Guide</span>
                    <small>{featuredPost.category_name || 'Community'} • {formatViews(featuredPost.views)} views</small>
                    <h3>{featuredPost.title}</h3>
                    <p>{stripHtml(featuredPost.content).slice(0, 190)}...</p>
                    <strong>Read Detail ›</strong>
                  </div>
                </Link>
              )}
            </div>
          ) : (
            <section className={styles.empty}>No posts found</section>
          )}
        </div>

        <aside className={styles.sidebar}>
          <label className={styles.searchBox}>
            <span>⌕</span>
            <input
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search discussions..."
            />
          </label>

          <section className={styles.sideCard}>
            <h3>Featured Topics</h3>
            <div className={styles.topicTags}>
              {['#ADC', '#JUNGLE', '#MACRO', '#MECHANICS', '#ITEMBUILD', '#PATCHNOTES'].map((tag) => (
                <button key={tag} type="button" onClick={() => setSearchTerm(tag.replace('#', ''))}>
                  {tag}
                </button>
              ))}
            </div>
          </section>

          <section className={styles.sideCard}>
            <h3>Contribution Board</h3>
            <div className={styles.ranking}>
              {topPosts.map((post, index) => (
                <Link key={post.id} to={`/blog/${post.slug}`}>
                  <strong>{String(index + 1).padStart(2, '0')}</strong>
                  <img src={post.thumbnail_url || '/images/course-default.jpg'} alt="" />
                  <span>
                    <b>{post.category_name || 'Guide'}</b>
                    <small>{formatViews(post.views)} points</small>
                  </span>
                </Link>
              ))}
            </div>
          </section>

          <section className={`${styles.sideCard} ${styles.eventsCard}`}>
            <h3>Upcoming Events</h3>
            <article>
              <time>20/05 • 20:00</time>
              <strong>Live coaching review with Challenger staff</strong>
              <small>□ Live Stream</small>
            </article>
            <article>
              <time>25/05 • 14:00</time>
              <strong>Community in-house tournament</strong>
              <small>⚑ Tournament</small>
            </article>
            <button type="button">View Full Schedule</button>
          </section>
        </aside>
      </section>
    </main>
  );
}

export default BlogPage;
