import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import bannerApi from '../api/bannerApi';
import styles from './BannerSlider.module.css';

function BannerSlider({ position = 'home_top' }) {
  const [banners, setBanners] = useState([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    let ignore = false;

    async function fetchBanners() {
      try {
        const response = await bannerApi.getAll();
        if (!ignore) {
          const items = (response.data.data || []).filter((banner) => !banner.position || banner.position === position);
          setBanners(items);
        }
      } catch (error) {
        console.error('Cannot fetch banners:', error);
      }
    }

    fetchBanners();

    return () => {
      ignore = true;
    };
  }, [position]);

  useEffect(() => {
    if (banners.length <= 1) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % banners.length);
    }, 10000);
    return () => window.clearInterval(timer);
  }, [banners.length]);

  if (!banners.length) {
    return null;
  }

  const banner = banners[activeIndex];
  const content = (
    <>
      <img src={banner.image_url} alt={banner.title} />
      <div className={styles.overlay}>
        <span>LoL Guide Courses</span>
        <h2>{banner.title}</h2>
      </div>
    </>
  );

  return (
    <section className={styles.slider} aria-label="Course banners">
      {banner.link_url ? (
        <Link to={banner.link_url} className={styles.slide} key={banner.id}>
          {content}
        </Link>
      ) : (
        <div className={styles.slide} key={banner.id}>
          {content}
        </div>
      )}

      {banners.length > 1 && (
        <>
          <button
            type="button"
            className={`${styles.arrow} ${styles.prev}`}
            onClick={() => setActiveIndex((activeIndex - 1 + banners.length) % banners.length)}
            aria-label="Previous banner"
          >
            ‹
          </button>
          <button
            type="button"
            className={`${styles.arrow} ${styles.next}`}
            onClick={() => setActiveIndex((activeIndex + 1) % banners.length)}
            aria-label="Next banner"
          >
            ›
          </button>
          <div className={styles.dots}>
            {banners.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className={index === activeIndex ? styles.activeDot : ''}
                onClick={() => setActiveIndex(index)}
                aria-label={`Banner ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export default BannerSlider;
