import { useNavigate } from 'react-router-dom';
import styles from './AboutPage.module.css';

const stats = [
  { value: '12,500+', label: 'Students trained', tone: 'cyan' },
  { value: '85%', label: 'Rank improvement in 30 days', tone: 'gold' },
  { value: '30+', label: 'Coaches and learning paths', tone: 'purple' },
];

const coaches = [
  {
    name: 'Minh "Tempo"',
    lane: 'Jungle',
    badge: 'Challenger',
    image: 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/LeeSin_0.jpg',
  },
  {
    name: 'An "Vector"',
    lane: 'Mid',
    badge: 'Analyst',
    image: 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Ahri_0.jpg',
  },
  {
    name: 'Khoa "Anchor"',
    lane: 'ADC',
    badge: 'Coach',
    image: 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Caitlyn_0.jpg',
  },
  {
    name: 'Lan "Serene"',
    lane: 'Support',
    badge: 'Mentor',
    image: 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Thresh_0.jpg',
  },
];

const values = [
  {
    icon: '⚡',
    title: 'Instant impact',
    text: 'Every lesson focuses on practical actions you can apply in your very next match.',
    tone: 'cyan',
  },
  {
    icon: '♟',
    title: 'Competitive mindset',
    text: 'Beyond combos, you learn map reading, wave control, tempo, and fight selection.',
    tone: 'gold',
  },
  {
    icon: '◆',
    title: 'Elite community',
    text: 'Connect with players who share the same goals and build consistent improvement habits.',
    tone: 'purple',
  },
];

function AboutPage() {
  const navigate = useNavigate();

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <span>About LoL Guide</span>
          <h1>
            Story
            <strong>About Us</strong>
          </h1>
          <p>
            We build a clear, practical, and easy-to-follow League of Legends learning system:
            from tier lists, builds, and runes to courses designed for players who want steady rank growth.
          </p>
          <button type="button" onClick={() => navigate('/courses')}>
            Explore the roadmap
          </button>
        </div>
      </section>

      <section className={styles.stats}>
        {stats.map((item) => (
          <article key={item.label} className={styles[item.tone]}>
            <strong>{item.value}</strong>
            <span>{item.label}</span>
          </article>
        ))}
      </section>

      <section className={styles.coaches}>
        <div className={styles.sectionTitle}>
          <span>Coaching Team</span>
          <h2>Specialized coaches for every role</h2>
          <p>Our paths are built to teach why decisions matter, not just what buttons to press.</p>
        </div>

        <div className={styles.coachGrid}>
          {coaches.map((coach) => (
            <article key={coach.name} className={styles.coachCard}>
              <img src={coach.image} alt={coach.name} />
              <div>
                <span>{coach.lane}</span>
                <b>{coach.badge}</b>
              </div>
              <h3>{coach.name}</h3>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.values}>
        <div className={styles.valuesImage} aria-hidden="true">
          <img src="/images/hero-bg.jpg" alt="" />
        </div>
        <div className={styles.valuesCopy}>
          <span>Training Philosophy</span>
          <h2>Core Values</h2>
          <div className={styles.valueList}>
            {values.map((item) => (
              <article key={item.title} className={styles[item.tone]}>
                <i>{item.icon}</i>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.cta}>
        <h2>Ready to become a better player?</h2>
        <p>Choose the right course for your lane and start upgrading your decision-making today.</p>
        <div>
          <button type="button" onClick={() => navigate('/courses')}>
            Start learning now
          </button>
          <button type="button" onClick={() => navigate('/')}>
            View tier list
          </button>
        </div>
      </section>
    </main>
  );
}

export default AboutPage;
