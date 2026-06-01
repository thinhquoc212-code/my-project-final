import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import championApi from '../api/championApi';
import HomeLaneBanner from '../components/HomeLaneBanner';
import LaneFilter from '../components/LaneFilter';
import SearchBar from '../components/SearchBar';
import TierList from '../components/TierList';
import styles from './HomePage.module.css';

function HomePage() {
  const navigate = useNavigate();
  const [selectedLane, setSelectedLane] = useState('');
  const [tierList, setTierList] = useState({ S: [], A: [], B: [], C: [] });
  const [spotlight, setSpotlight] = useState({
    overpowered: [],
    lowEloPicks: [],
    bans: [],
  });
  const [isLoading, setIsLoading] = useState(false);
  const [highlightedChampionId, setHighlightedChampionId] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchTierList() {
      setIsLoading(true);

      try {
        const response = await championApi.getTierList(selectedLane);

        if (isMounted) {
          setTierList(response.data.data);
        }
      } catch (error) {
        console.error('Cannot fetch tier list:', error);
        if (isMounted) {
          setTierList({ S: [], A: [], B: [], C: [] });
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    fetchTierList();

    return () => {
      isMounted = false;
    };
  }, [selectedLane]);

  useEffect(() => {
    let isMounted = true;

    async function fetchSpotlight() {
      try {
        const response = await championApi.getSpotlight(selectedLane);

        if (isMounted) {
          setSpotlight(response.data.data || {
            overpowered: [],
            lowEloPicks: [],
            bans: [],
          });
        }
      } catch (error) {
        console.error('Cannot fetch champion spotlight:', error);
        if (isMounted) {
          setSpotlight({ overpowered: [], lowEloPicks: [], bans: [] });
        }
      }
    }

    fetchSpotlight();

    return () => {
      isMounted = false;
    };
  }, [selectedLane]);

  function navigateToChampion(champion) {
    const slug = encodeURIComponent(champion.name.toLowerCase().replace(/\s+/g, '-').replace(/'/g, ''));
    navigate(`/champion/${slug}?lane=${champion.lane}`);
  }

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <h1>
          <span>Challenger-Written Builds</span>
          <strong>For Every Champion</strong>
        </h1>
        <img
          className={styles.badge}
          src="/images/rank-badge.png"
          alt="League rank badge"
        />
        <div className={styles.heroSearch}>
          <SearchBar
            size="large"
            placeholder="Tìm kiếm tướng... (VD: Jinx, Thresh, Ahri)"
            autoFocus={false}
            onSelectChampion={navigateToChampion}
          />
        </div>
        <p className={styles.subtitle}>
          <span>The only stats site with hand-crafted insights from Challenger Players.</span>
          <span>
            Not auto-generated - <strong>every rune, every item, explained.</strong>
          </span>
        </p>
      </section>

      <HomeLaneBanner />

      <section id="tier-list" className={styles.tierIntro}>
        <div className={styles.tierTitle}>
          <span>LoL Guide</span>
          <h2>Tier List</h2>
          <p>
            Patch <strong>26.11</strong>
          </p>
        </div>
        <LaneFilter
          selectedLane={selectedLane}
          onSelectLane={(lane) => {
            setHighlightedChampionId(null);
            setSelectedLane((currentLane) => (currentLane === lane ? '' : lane));
          }}
        />
        <section className={styles.spotlight} aria-label="Champion spotlight">
          <div className={styles.overpoweredGroup}>
            <div className={styles.spotlightChampions}>
              {spotlight.overpowered.map((champion) => (
                <button
                  key={champion.id}
                  type="button"
                  onClick={() => navigateToChampion(champion)}
                  title={`${champion.name} - ${Number(champion.win_rate).toFixed(1)}% WR`}
                >
                  <img src={champion.image_url} alt={champion.name} />
                  <span>↑</span>
                </button>
              ))}
            </div>
            <div className={styles.spotlightTitle}>
              <span />
              <strong>Overpowered</strong>
              <span />
            </div>
          </div>

          <div className={styles.spotlightBottom}>
            <article className={styles.lowEloGroup}>
              <div>
                {spotlight.lowEloPicks.map((champion) => (
                  <button
                    key={champion.id}
                    type="button"
                    onClick={() => navigateToChampion(champion)}
                    title={`${champion.name} - ${Number(champion.pick_rate).toFixed(1)}% Pick`}
                  >
                    <img src={champion.image_url} alt={champion.name} />
                  </button>
                ))}
              </div>
              <h3>Low Elo Picks</h3>
            </article>

            <article className={styles.bansGroup}>
              <div>
                {spotlight.bans.map((champion) => (
                  <button
                    key={champion.id}
                    type="button"
                    onClick={() => navigateToChampion(champion)}
                    title={`${champion.name} - ${Number(champion.ban_rate).toFixed(1)}% Ban`}
                  >
                    <img src={champion.image_url} alt={champion.name} />
                  </button>
                ))}
              </div>
              <h3>Bans</h3>
            </article>
          </div>
        </section>
      </section>

      <section className={styles.tierSection}>
        <TierList
          data={tierList}
          isLoading={isLoading}
          highlightedChampionId={highlightedChampionId}
        />
      </section>
    </main>
  );
}

export default HomePage;
