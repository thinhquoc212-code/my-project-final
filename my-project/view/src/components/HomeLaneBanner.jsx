import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import championApi from '../api/championApi';
import styles from './HomeLaneBanner.module.css';

const lanes = [
  {
    key: 'TOP',
    label: 'Top Lane',
    title: 'Top Lane Fundamentals',
    subtitle: 'Đè đường, kiểm soát wave và tạo áp lực side lane.',
    accent: '#EF4444',
    fallback: 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Aatrox_0.jpg',
  },
  {
    key: 'JUNGLE',
    label: 'Jungle',
    title: 'Jungle Pathing & Tempo',
    subtitle: 'Route rừng thông minh, gank đúng nhịp và kiểm soát mục tiêu.',
    accent: '#22C55E',
    fallback: 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/LeeSin_0.jpg',
  },
  {
    key: 'MID',
    label: 'Mid Lane',
    title: 'Mid Lane Carry Map',
    subtitle: 'Ưu tiên đường giữa, roaming và snowball toàn bản đồ.',
    accent: '#A78BFA',
    fallback: 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Ahri_0.jpg',
  },
  {
    key: 'ADC',
    label: 'Bot / ADC',
    title: 'Bot Lane Damage Core',
    subtitle: 'Giữ vị trí, farm ổn định và gây sát thương trong giao tranh.',
    accent: '#60A5FA',
    fallback: 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Caitlyn_0.jpg',
  },
  {
    key: 'SUPPORT',
    label: 'Support',
    title: 'Support Vision & Engage',
    subtitle: 'Cắm mắt, mở giao tranh và bảo kê chủ lực đúng thời điểm.',
    accent: '#FBBF24',
    fallback: 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Thresh_0.jpg',
  },
];

function championSlug(name) {
  return encodeURIComponent(String(name || '').toLowerCase().replace(/\s+/g, '-').replace(/'/g, ''));
}

function flattenTierList(data) {
  return ['S', 'A', 'B', 'C'].flatMap((tier) => data?.[tier] || []);
}

function HomeLaneBanner() {
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const [laneChampions, setLaneChampions] = useState({});

  useEffect(() => {
    let ignore = false;

    async function fetchLaneChampions() {
      try {
        const responses = await Promise.all(
          lanes.map((lane) => championApi.getTierList(lane.key).catch(() => null)),
        );

        if (ignore) return;

        const nextLaneChampions = {};
        responses.forEach((response, index) => {
          nextLaneChampions[lanes[index].key] = flattenTierList(response?.data?.data).slice(0, 4);
        });
        setLaneChampions(nextLaneChampions);
      } catch (error) {
        console.error('Cannot fetch lane banner champions:', error);
      }
    }

    fetchLaneChampions();

    return () => {
      ignore = true;
    };
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      changeSlide((activeIndex + 1) % lanes.length);
    }, 10000);
    return () => window.clearInterval(timer);
  }, [activeIndex]);

  const activeLane = lanes[activeIndex];
  const champions = laneChampions[activeLane.key] || [];
  const backgroundImage = champions[0]?.image_url || activeLane.fallback;

  const statText = useMemo(() => {
    if (!champions.length) return 'Dữ liệu lane đang cập nhật từ database';
    return `${champions.length} tướng nổi bật từ tier list ${activeLane.label}`;
  }, [activeLane.label, champions.length]);

  function changeSlide(nextIndex) {
    if (nextIndex === activeIndex) return;
    setIsFading(true);
    window.setTimeout(() => {
      setActiveIndex(nextIndex);
      window.setTimeout(() => setIsFading(false), 40);
    }, 220);
  }

  function openLaneCourses() {
    navigate(`/courses?lane=${activeLane.key}`);
  }

  function openChampion(event, champion) {
    event.stopPropagation();
    navigate(`/champion/${championSlug(champion.name)}?lane=${champion.lane || activeLane.key}`);
  }

  return (
    <section
      className={styles.banner}
      style={{
        '--lane-accent': activeLane.accent,
        '--lane-bg': `url(${backgroundImage})`,
      }}
      aria-label="Lane guide banner"
    >
      <button
        type="button"
        className={`${styles.arrow} ${styles.prev}`}
        onClick={() => changeSlide((activeIndex - 1 + lanes.length) % lanes.length)}
        aria-label="Lane trước"
      >
        <span>‹</span>
      </button>

      <div
        role="button"
        tabIndex={0}
        className={`${styles.slide} ${isFading ? styles.fading : ''}`}
        onClick={openLaneCourses}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            openLaneCourses();
          }
        }}
        aria-label={`Xem khóa học ${activeLane.label}`}
      >
        <div className={styles.copy}>
          <span>{activeLane.label}</span>
          <h2>{activeLane.title}</h2>
          <p>{activeLane.subtitle}</p>
          <small>{statText}</small>
          <span className={styles.cta}>Xem khóa học</span>
        </div>

        <div className={styles.championPanel}>
          <strong>{activeLane.key}</strong>
          <div>
            {champions.map((champion) => (
              <button
                key={champion.id}
                type="button"
                onClick={(event) => openChampion(event, champion)}
                title={champion.name}
              >
                <img src={champion.image_url} alt={champion.name} />
                <span>{champion.tier}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <button
        type="button"
        className={`${styles.arrow} ${styles.next}`}
        onClick={() => changeSlide((activeIndex + 1) % lanes.length)}
        aria-label="Lane tiếp theo"
      >
        <span>›</span>
      </button>

      <div className={styles.dots}>
        {lanes.map((lane, index) => (
          <button
            key={lane.key}
            type="button"
            className={index === activeIndex ? styles.activeDot : ''}
            onClick={() => changeSlide(index)}
            aria-label={lane.label}
          >
            <span>{lane.key === 'ADC' ? 'BOT' : lane.key}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

export default HomeLaneBanner;
