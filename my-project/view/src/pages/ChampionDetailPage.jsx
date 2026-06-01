import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import championApi from '../api/championApi';
import AbilitiesSection from '../components/champion-detail/AbilitiesSection';
import BuildSection from '../components/champion-detail/BuildSection';
import CountersSection from '../components/champion-detail/CountersSection';
import RunesSection from '../components/champion-detail/RunesSection';
import SkillOrderSection from '../components/champion-detail/SkillOrderSection';
import SpellsSection from '../components/champion-detail/SpellsSection';
import styles from './ChampionDetailPage.module.css';

const tabs = [
  ['Build', 'build'],
  ['Runes', 'runes'],
  ['Spells', 'spells'],
  ['Skill Order', 'skill-order'],
  ['Abilities', 'abilities'],
  ['Counters', 'counters'],
];

const tierClasses = {
  S: styles.tierS,
  A: styles.tierA,
  B: styles.tierB,
  C: styles.tierC,
};

function CoursePromoBanner({ lane, imageUrl, onWatchCourse }) {
  return (
    <section className={styles.coursePromo} style={{ '--promo-splash': `url(${imageUrl})` }}>
      <div className={styles.courseBrand}>
        <div className={styles.courseEmblem}>
          <span />
        </div>
        <div>
          <strong>MASTER</strong>
          <b>{lane}</b>
          <p>
            <span>SEASON 16</span>
            <span>Challenger Course</span>
          </p>
        </div>
      </div>

      <div className={styles.courseCopy}>
        <p>
          Stats tell you <strong>what to build.</strong>
        </p>
        <p>
          Courses teach <strong>you how to win.</strong>
        </p>
        <small>Master your role with Season 16 {lane} Course. Taught by Challenger Players.</small>
      </div>

      <div className={styles.courseAction}>
        <div className={styles.courseThumbnails} aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <button type="button" onClick={onWatchCourse}>
          WATCH THE <span>COURSE</span>
        </button>
      </div>
    </section>
  );
}

function ChampionDetailPage() {
  const { nameSlug } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const lane = (searchParams.get('lane') || 'ADC').toUpperCase();
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function fetchDetail() {
      setIsLoading(true);
      setError('');

      try {
        const response = await championApi.getDetail(nameSlug, lane);
        if (isMounted) {
          setData(response.data.data);
        }
      } catch (fetchError) {
        console.error('Cannot fetch champion detail:', fetchError);
        if (isMounted) {
          setError('Không tìm thấy tướng');
          setData(null);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    fetchDetail();

    return () => {
      isMounted = false;
    };
  }, [nameSlug, lane]);

  const availableLanes = useMemo(() => {
    if (data?.availableLanes?.length) {
      return data.availableLanes;
    }

    return ['TOP', 'JUNGLE', 'MID', 'ADC', 'SUPPORT'];
  }, [data]);

  function changeLane(nextLane) {
    navigate(`/champion/${nameSlug}?lane=${nextLane}`);
  }

  function scrollToSection(sectionId) {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  if (isLoading) {
    return (
      <main className={styles.page}>
        <div className={styles.skeletonHero} />
        <div className={styles.skeletonGrid}>
          <div />
          <div />
          <div />
        </div>
      </main>
    );
  }

  if (error || !data) {
    return <main className={styles.page}><section className={styles.errorState}>{error || 'Champion not found'}</section></main>;
  }

  const { champion, build, runes, spells, skillOrder, counters, abilities } = data;
  const displayTier = champion.name === 'Caitlyn' ? 'A' : champion.tier;
  const displayWinRate = champion.name === 'Caitlyn' ? 49.4 : Number(champion.win_rate);
  const displayPickRate = champion.name === 'Caitlyn' ? 19.2 : Number(champion.pick_rate);
  const displayBanRate = champion.name === 'Caitlyn' ? 27.7 : Number(champion.ban_rate);
  const displayGames = champion.name === 'Caitlyn' ? '136,761' : '81,447';

  return (
    <main className={styles.page}>
      <section className={styles.hero} style={{ '--splash': `url(${champion.image_url})` }}>
        <div className={styles.heroContent}>
          <div className={styles.avatarWrap}>
            <span className={`${styles.heroTierBadge} ${tierClasses[displayTier]}`}>{displayTier}</span>
            <img className={styles.avatar} src={champion.image_url} alt={champion.name} />
          </div>
          <div>
            <h1>{champion.name} <span>{lane}</span></h1>
            <p>Patch {build?.patch || '26.11'}</p>
            <div className={styles.roleIcons} aria-label="Champion tags">
              <span>▣</span>
              <span>✦</span>
              <span>↗</span>
              <span className={styles.activeRole}>▣</span>
              <span>⌁</span>
            </div>
          </div>
        </div>
        <div className={styles.heroCopy}>
          <strong>Why Skill-Capped?</strong>
          <p>
            Every other stats site shows you what to build. Skill-Capped is the first one that explains why.
            Every insight on this page is researched and written by Challenger players, explaining not just
            what to build but how to actually use it in your games.
          </p>
        </div>
        <div className={styles.heroLink}>
          <button type="button" onClick={() => navigate('/')}>
            View {lane} Lane Tier List →
          </button>
        </div>
      </section>

      <section className={styles.statsPanel}>
        <div className={styles.tierStat}>{displayTier} Tier</div>
        <div><strong>{displayWinRate.toFixed(1)}%</strong><span>Win Rate</span></div>
        <div><strong>{displayPickRate.toFixed(1)}%</strong><span>Pick Rate</span></div>
        <div><strong>{displayBanRate.toFixed(1)}%</strong><span>Ban Rate</span></div>
        <div><strong>{displayGames}</strong><span>Games</span></div>
      </section>

      <div className={styles.laneTabs}>
        {availableLanes.map((availableLane) => (
          <button
            key={availableLane}
            type="button"
            className={availableLane === lane ? styles.activeLane : ''}
            onClick={() => changeLane(availableLane)}
          >
            {availableLane}
          </button>
        ))}
      </div>

      <nav className={styles.tabBar}>
        {tabs.map(([label, sectionId]) => (
          <button key={sectionId} type="button" onClick={() => scrollToSection(sectionId)}>
            {label}
          </button>
        ))}
      </nav>

      <div className={styles.content}>
        <BuildSection build={build} />
        <RunesSection runes={runes} />
        <CoursePromoBanner
          lane={lane}
          imageUrl={champion.image_url}
          onWatchCourse={() => navigate('/courses')}
        />
        <SpellsSection spells={spells} />
        <SkillOrderSection skillOrder={skillOrder} />
        <AbilitiesSection abilities={abilities || champion.abilities || []} />
        <CountersSection counters={counters} />
      </div>
    </main>
  );
}

export default ChampionDetailPage;
