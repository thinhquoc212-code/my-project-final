import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import championApi from '../api/championApi';
import styles from './ChampionBuildPage.module.css';

const patch = '26.11';
const caitlynSplash = 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Caitlyn_0.jpg';
const caitlynSquare = 'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/Caitlyn.png';
const fallbackIcon = caitlynSquare;

function itemIcon(id) {
  return `https://ddragon.leagueoflegends.com/cdn/14.24.1/img/item/${id}.png`;
}

function abilityIcon(name) {
  return `https://ddragon.leagueoflegends.com/cdn/14.24.1/img/spell/${name}.png`;
}

const buildItems = [
  { title: 'Starting Items', subtitle: 'First Buy', items: ['1055', '2003'], winRate: '49.7%', matches: '33,971 matches', note: 'Best starting items for every game.' },
  { title: 'Core Build', items: ['3006', '6672', '3031'], winRate: '53.9%', matches: '1,520 matches', note: 'Stormrazor is best for ADC Caitlyn. Infinity Edge is always the best second item for damage.' },
  { title: 'Fourth Item', items: ['3036', '3094', '3033'], winRate: '57.0%', matches: '2,144 matches', note: 'Go damage in most games. Swap to range or armor penetration when the enemy draft demands it.' },
  { title: 'Fifth Item', items: ['3036', '3033', '3094'], winRate: '57.5%', matches: '2,347 matches', note: 'Finish your last crit slot based on whether you need range, armor penetration, or raw damage.' },
  { title: 'Sixth And Seventh Items', items: ['3072', '3026', '3139'], winRate: '56.4%', matches: '7,515 matches', note: 'Bloodthirster for general use, Guardian Angel versus assassins, Mercurial Scimitar into heavy CC.' },
];

const duos = [
  ['Sona', '54.6%', '535 games', 'Sona'],
  ["Vel'Koz", '53.4%', '784 games', 'Velkoz'],
  ['Braum', '52.9%', '917 games', 'Braum'],
  ['Zilean', '51.8%', '504 games', 'Zilean'],
  ['Senna', '51.3%', '1.8k games', 'Senna'],
];

const hardMatchups = [
  ['Senna', '46.2%', 'Senna'],
  ['Ashe', '47.1%', 'Ashe'],
  ['Jinx', '47.5%', 'Jinx'],
  ['Twitch', '48.4%', 'Twitch'],
  ['Jhin', '48.9%', 'Jhin'],
  ['Varus', '49.0%', 'Varus'],
];

const bestMatchups = [
  ['Miss Fortune', '52.3%', 'MissFortune'],
  ['Sivir', '51.7%', 'Sivir'],
  ['Zeri', '51.7%', 'Zeri'],
  ['Draven', '51.4%', 'Draven'],
  ["Kai'Sa", '51.0%', 'Kaisa'],
  ['Lucian', '50.8%', 'Lucian'],
];

const skillRows = [
  ['Piltover Peacemaker', 'Q', 'CaitlynQ', [1, 4, 5, 7, 9]],
  ['Yordle Snap Trap', 'W', 'CaitlynW', [2, 8, 10, 12, 13]],
  ['90 Caliber Net', 'E', 'CaitlynE', [3, 14, 15, 17, 18]],
  ['Ace in the Hole', 'R', 'CaitlynR', [6, 11, 16]],
];

function Stat({ label, value }) {
  return (
    <div className={styles.stat}>
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  );
}

function IconRow({ items }) {
  return (
    <div className={styles.iconRow}>
      {items.map((id) => (
        <img
          key={id}
          src={itemIcon(id)}
          alt=""
          loading="lazy"
          onError={(event) => {
            event.currentTarget.src = fallbackIcon;
          }}
        />
      ))}
    </div>
  );
}

function MatchupCard({ item, type = 'neutral' }) {
  const [name, value, image] = item;

  return (
    <article className={`${styles.matchupCard} ${styles[type]}`}>
      <img
        src={`https://ddragon.leagueoflegends.com/cdn/14.24.1/img/champion/${image}.png`}
        alt={name}
        loading="lazy"
        onError={(event) => {
          event.currentTarget.src = fallbackIcon;
        }}
      />
      <h4>{name}</h4>
      <strong>{value}</strong>
      <span>Patch {patch}</span>
    </article>
  );
}

function CaitlynBuild({ champion }) {
  const imageUrl = champion.image_url || caitlynSplash;

  return (
    <main className={styles.page}>
      <nav className={styles.subnav}>
        <Link to="/">Tier List</Link>
        <span>Quick Build</span>
        <strong>Full Build</strong>
        <a href="#runes">Runes</a>
        <a href="#matchups">Matchups</a>
        <a href="#skills">Skill Order</a>
        <a href="#builds">Builds</a>
      </nav>

      <section className={styles.hero} style={{ '--hero-image': `url(${imageUrl})` }}>
        <div className={styles.avatarWrap}>
          <span className={styles.tierBadge}>{champion.tier}</span>
          <img
            src={caitlynSquare}
            alt={champion.name}
            onError={(event) => {
              event.currentTarget.src = fallbackIcon;
            }}
          />
        </div>
        <div>
          <h1>{champion.name} <span>{champion.lane}</span></h1>
          <p>Patch {patch}</p>
          <div className={styles.roleIcons}>
            <span>ADC</span>
            <span>Crit</span>
            <span>Range</span>
          </div>
        </div>
        <div className={styles.heroCopy}>
          <strong>Why this build?</strong>
          <p>
            Caitlyn wins lane by using range advantage, trap control, and clean item spikes.
            This page gives a compact build reference for runes, matchups, skills, and items.
          </p>
        </div>
      </section>

      <section className={styles.statsBar}>
        <Stat label="Tier" value="A Tier" />
        <Stat label="Win Rate" value="49.4%" />
        <Stat label="Pick Rate" value="19.2%" />
        <Stat label="Ban Rate" value="27.7%" />
        <Stat label="Games" value="136,761" />
      </section>

      <section id="runes" className={styles.panel}>
        <div className={styles.panelHeader}>
          <h2>Recommended Build</h2>
          <IconRow items={['3006', '6672', '3031']} />
        </div>
        <div className={styles.runeLayout}>
          <div className={styles.runeBoard}>
            <div>
              <h3>Precision <span>Primary</span></h3>
              <div className={styles.runeGrid}>
                {['Lethal', 'Fleet', 'Presence', 'Alacrity', 'Coup', 'Cut'].map((rune, index) => (
                  <span key={rune} className={index < 4 ? styles.activeRune : ''}>{rune}</span>
                ))}
              </div>
            </div>
            <div>
              <h3>Inspiration <span>Secondary</span></h3>
              <div className={styles.runeGrid}>
                {['Boots', 'Biscuits', 'Insight', 'Market', 'Tonic', 'Velocity'].map((rune, index) => (
                  <span key={rune} className={index < 2 ? styles.activeRuneBlue : ''}>{rune}</span>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.explainStack}>
            <article>
              <h3>Tempo Default, Fleet Situational</h3>
              <p>
                Take Lethal Tempo when you can auto freely in extended fights. Swap to Fleet Footwork
                against heavy poke or lanes where sustain matters more than damage.
              </p>
            </article>
            <article>
              <h3>Poke Pays for Your Traps</h3>
              <p>
                Presence of Mind rewards Caitlyn's long range. Keep pressuring with autos and Q so
                trap setups become easier around waves and objectives.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.quickBuildPanel}>
        {buildItems.slice(0, 4).map((group) => (
          <article key={group.title}>
            <span>{group.subtitle || group.title}</span>
            <h3>{group.title}</h3>
            <IconRow items={group.items} />
            <strong>{group.winRate} WR</strong>
            <small>{group.matches}</small>
          </article>
        ))}
      </section>

      <section className={styles.courseBanner}>
        <div>
          <span>Master ADC</span>
          <strong>Stats tell you what to build. Courses teach you how to win.</strong>
          <p>Master your role with a focused ADC course taught by high-rank players.</p>
        </div>
        <Link to="/courses">Watch the course</Link>
      </section>

      <section id="matchups" className={styles.panel}>
        <div className={styles.panelHeader}>
          <h2>Best Duos with Caitlyn</h2>
          <span>Duo WR - Patch {patch}</span>
        </div>
        <div className={styles.cardGrid}>
          {duos.map((item) => <MatchupCard key={item[0]} item={item} type="good" />)}
        </div>
      </section>

      <section className={`${styles.panel} ${styles.splitPanel}`}>
        <div>
          <h2 className={styles.redTitle}>Hardest Matchups</h2>
          <p>Caitlyn struggles most against these champions.</p>
          <div className={styles.miniGrid}>
            {hardMatchups.map((item) => <MatchupCard key={item[0]} item={item} type="bad" />)}
          </div>
        </div>
        <div>
          <h2 className={styles.greenTitle}>Best Matchups</h2>
          <p>Caitlyn is strong against these champions.</p>
          <div className={styles.miniGrid}>
            {bestMatchups.map((item) => <MatchupCard key={item[0]} item={item} type="good" />)}
          </div>
        </div>
      </section>

      <div className={styles.sectionDivider}>Caitlyn Abilities</div>

      <section id="skills" className={`${styles.panel} ${styles.skillPanel}`}>
        <article className={styles.priorityCard}>
          <h2>Skill Priority</h2>
          <div className={styles.spellPriority}>
            {['CaitlynQ', 'CaitlynW', 'CaitlynE'].map((spell) => (
              <img
                key={spell}
                src={abilityIcon(spell)}
                alt=""
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.src = fallbackIcon;
                }}
              />
            ))}
          </div>
          <strong>52.6% WR</strong>
          <span>81,447 matches</span>
        </article>
        <article className={styles.skillPath}>
          <h2>Skill Path <span>Most popular ability leveling order</span></h2>
          {skillRows.map(([name, keyName, icon, levels]) => (
            <div key={name} className={styles.skillRow}>
              <img
                src={abilityIcon(icon)}
                alt=""
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.src = fallbackIcon;
                }}
              />
              <span>{keyName}</span>
              <p>{name}</p>
              <div>
                {Array.from({ length: 18 }).map((_, index) => (
                  <b key={index} className={levels.includes(index + 1) ? styles.levelActive : ''}>
                    {levels.includes(index + 1) ? index + 1 : ''}
                  </b>
                ))}
              </div>
            </div>
          ))}
        </article>
      </section>

      <section className={styles.guideBlock}>
        <div className={styles.guideTabs}>
          <button type="button">Headshots Don't Overwrite</button>
          <button type="button">Trapped Targets Take Full Q</button>
          <button type="button">Short CC? Trap Behind Them</button>
          <button type="button">Buffer Everything During E</button>
        </div>
        <div>
          <img
            src={abilityIcon('CaitlynW')}
            alt=""
            onError={(event) => {
              event.currentTarget.src = fallbackIcon;
            }}
          />
          <h2>Headshots Do Not Overwrite</h2>
          <p>
            Caitlyn's trap headshots are separate from her passive headshot. Place traps behind
            crowd control, then auto immediately to chain damage without wasting a proc.
          </p>
          <ul>
            <li>Trap under enemies affected by long crowd control.</li>
            <li>Use Q after trap autos when the target cannot dodge.</li>
            <li>Keep E for spacing unless it confirms a lethal combo.</li>
          </ul>
        </div>
      </section>

      <div className={styles.sectionDivider}>Caitlyn Builds</div>

      <section id="builds" className={styles.buildGrid}>
        {buildItems.map((group) => (
          <article key={group.title} className={styles.buildCard}>
            <h2>{group.title}</h2>
            {group.subtitle && <span>{group.subtitle}</span>}
            <IconRow items={group.items} />
            {group.winRate && <strong>{group.winRate} WR</strong>}
            {group.matches && <span>{group.matches}</span>}
            <p>{group.note}</p>
          </article>
        ))}
      </section>

      <div className={styles.sectionDivider}>Caitlyn Advanced Builds</div>

      <section className={styles.advancedBuild}>
        <aside>
          <h2>Standard Build</h2>
          <IconRow items={['3006', '6672', '3031', '3036', '3033', '3072']} />
        </aside>
        <article>
          <h3>Core Build</h3>
          <p>
            Maximize headshot damage while adding enough attack speed to stack passive faster.
            Start with boots and first damage item, then go straight into Infinity Edge for the
            largest mid-game spike.
          </p>
          <ul>
            <li>Get core crit items before branching into situational defense.</li>
            <li>Pick armor penetration when frontliners are buying armor early.</li>
            <li>Finish with sustain or cleanse effects when fights become harder to auto in.</li>
          </ul>
        </article>
      </section>
    </main>
  );
}

function GenericChampionBuild({ champion }) {
  return (
    <main className={styles.page}>
      <section className={styles.emptyState}>
        <img src={champion.image_url} alt={champion.name} />
        <div>
          <span>Builds template</span>
          <h1>{champion.name}</h1>
          <p>
            Trang builds mẫu hiện đã được dựng cho Caitlyn. Champion này đã lấy đúng từ database,
            có thể mở rộng cùng layout ở bước tiếp theo.
          </p>
          <Link to="/">Quay lại Tier List</Link>
        </div>
      </section>
    </main>
  );
}

function ChampionBuildPage() {
  const { id } = useParams();
  const [champion, setChampion] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function fetchChampion() {
      setIsLoading(true);
      setError('');

      try {
        const response = await championApi.getById(id);
        if (isMounted) {
          setChampion(response.data.data);
        }
      } catch (fetchError) {
        console.error('Cannot fetch champion:', fetchError);
        if (isMounted) {
          setError('Không thể tải thông tin tướng.');
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    fetchChampion();

    return () => {
      isMounted = false;
    };
  }, [id]);

  const isCaitlyn = useMemo(() => champion?.name?.toLowerCase() === 'caitlyn', [champion]);

  if (isLoading) {
    return <main className={styles.page}><section className={styles.loading}>Đang tải build...</section></main>;
  }

  if (error || !champion) {
    return <main className={styles.page}><section className={styles.loading}>{error || 'Không tìm thấy tướng.'}</section></main>;
  }

  return isCaitlyn
    ? <CaitlynBuild champion={champion} />
    : <GenericChampionBuild champion={champion} />;
}

export default ChampionBuildPage;
