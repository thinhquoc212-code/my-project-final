import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import postApi from '../api/postApi';
import styles from './PostDetailPage.module.css';

function PostDetailPage() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let ignore = false;

    async function fetchPost() {
      setIsLoading(true);
      try {
        const response = await postApi.getBySlug(slug);
        if (!ignore) setPost(response.data.data);
      } catch (error) {
        console.error('Cannot fetch post:', error);
        if (!ignore) setPost(null);
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }

    fetchPost();

    return () => {
      ignore = true;
    };
  }, [slug]);

  if (isLoading) {
    return <main className={styles.page}><div className={styles.skeleton} /></main>;
  }

  if (!post) {
    return (
      <main className={styles.page}>
        <section className={styles.empty}>
          <h1>Không tìm thấy bài viết</h1>
          <Link to="/blog">Quay lại Blog</Link>
        </section>
      </main>
    );
  }

  return (
    <main className={styles.page}>
      <article className={styles.article}>
        <header>
          <span>{post.category_name || 'Guide'} • {Number(post.views || 0).toLocaleString('vi-VN')} lượt xem</span>
          <h1>{post.title}</h1>
          <p>{post.author_name || 'LoL Guide'} • {new Date(post.created_at).toLocaleDateString('vi-VN')}</p>
        </header>
        {post.thumbnail_url && <img src={post.thumbnail_url} alt={post.title} />}
        <div className={styles.content} dangerouslySetInnerHTML={{ __html: post.content || '' }} />
      </article>
    </main>
  );
}

export default PostDetailPage;
