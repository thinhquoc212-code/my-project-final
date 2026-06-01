import styles from '../../pages/ChampionDetailPage.module.css';

const items = [1, 2, 3, 4, 5, 6];

const fallbackOptions = [
  {
    name: 'Lord Dominik\'s Regards',
    image: 'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/item/3036.png',
  },
  {
    name: 'Bloodthirster',
    image: 'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/item/3072.png',
  },
  {
    name: 'Mercurial Scimitar',
    image: 'https://ddragon.leagueoflegends.com/cdn/14.24.1/img/item/3139.png',
  },
];

function getBuildItem(build, number) {
  return {
    name: build[`item_${number}`],
    image: build[`item_${number}_img`],
  };
}

function ItemIcon({ item, size = 'normal' }) {
  if (!item?.image) {
    return null;
  }

  return (
    <img
      className={size === 'small' ? styles.inlineItemIcon : ''}
      src={item.image}
      alt={item.name}
      title={item.name}
    />
  );
}

function OptionRow({ item, winRate, matches, handPicked = false }) {
  return (
    <div className={styles.coreOptionRow}>
      <ItemIcon item={item} />
      <div>
        {handPicked ? (
          <strong><span aria-hidden="true">★</span> Hand Picked</strong>
        ) : (
          <strong>{winRate}% WR</strong>
        )}
        <small>{matches}</small>
      </div>
    </div>
  );
}

function NoteBox({ title, tone = 'blue', children }) {
  return (
    <div className={`${styles.coreNote} ${tone === 'gold' ? styles.goldNote : ''}`}>
      <h4>{title}</h4>
      <p>{children}</p>
    </div>
  );
}

function CoreBuildSection({ build }) {
  const coreItems = [getBuildItem(build, 1), getBuildItem(build, 2), getBuildItem(build, 3)];
  const fourthOptions = [getBuildItem(build, 4), getBuildItem(build, 5), fallbackOptions[0]];
  const fifthOptions = [getBuildItem(build, 5), fallbackOptions[0], getBuildItem(build, 4)];
  const finalOptions = [getBuildItem(build, 6), fallbackOptions[1], fallbackOptions[2]];

  return (
    <div className={styles.coreBuildSection}>
      <article className={styles.coreBuildCard}>
        <h3>Core Build</h3>
        <div className={styles.coreItemPath}>
          {coreItems.map((item, index) => (
            <div className={styles.coreItemStep} key={item.name || index}>
              <ItemIcon item={item} />
              {index < coreItems.length - 1 && <b aria-hidden="true">›</b>}
            </div>
          ))}
        </div>
        <div className={styles.coreMetric}>
          <strong>{(Number(build.win_rate) + 2.6).toFixed(1)}% WR</strong>
          <small>1,520 Matches</small>
        </div>
        <NoteBox title="Core Items" tone="gold">
          <ItemIcon item={coreItems[0]} size="small" /> is your first spike. <ItemIcon item={coreItems[2]} size="small" /> is
          the damage item that turns your mid game fights online.
        </NoteBox>
      </article>

      <article className={styles.coreBuildCard}>
        <h3>Fourth Item</h3>
        <div className={styles.coreOptionList}>
          <OptionRow item={fourthOptions[0]} winRate="57.0" matches="2,144 Matches" />
          <OptionRow item={fourthOptions[1]} winRate="54.8" matches="35,100 Matches" />
          <OptionRow item={fourthOptions[2]} winRate="54.2" matches="29,771 Matches" />
        </div>
        <NoteBox title="More Damage">
          <ItemIcon item={fourthOptions[0]} size="small" /> is best in most situations. Swap to{' '}
          <ItemIcon item={fourthOptions[2]} size="small" /> when enemies are stacking armor early.
        </NoteBox>
      </article>

      <article className={styles.coreBuildCard}>
        <h3>Fifth Item</h3>
        <div className={styles.coreOptionList}>
          <OptionRow item={fifthOptions[0]} winRate="57.5" matches="2,347 Matches" />
          <OptionRow item={fifthOptions[1]} winRate="58.3" matches="16,396 Matches" />
          <OptionRow item={fifthOptions[2]} winRate="55.1" matches="16,895 Matches" />
        </div>
        <NoteBox title="Max Your Crit">
          Get your last major damage item here, defaulting to <ItemIcon item={fifthOptions[0]} size="small" /> if you do
          not have it yet, then choose based on enemy armor.
        </NoteBox>
      </article>

      <article className={styles.coreBuildCard}>
        <h3>Sixth And Seventh Items</h3>
        <div className={styles.coreOptionList}>
          <OptionRow item={finalOptions[0]} winRate="56.4" matches="7,515 Matches" />
          <OptionRow item={finalOptions[1]} winRate="57.5" matches="6,313 Matches" />
          <OptionRow item={finalOptions[2]} handPicked matches="Curated Choice" />
        </div>
        <NoteBox title="Final Items">
          <ItemIcon item={finalOptions[0]} size="small" /> for general use, <ItemIcon item={finalOptions[1]} size="small" /> to
          survive burst, and <ItemIcon item={finalOptions[2]} size="small" /> to answer heavy crowd control.
        </NoteBox>
      </article>

      <div className={styles.advancedBuildDivider}>
        <span>{build.lane || 'ADC'} Advanced Builds</span>
      </div>
    </div>
  );
}

function BuildSection({ build }) {
  if (!build) {
    return (
      <section id="build" className={styles.sectionCard}>
        <div className={styles.emptyDetailState}>
          <span>📦</span>
          <strong>Chưa có dữ liệu build cho lane này</strong>
          <small>Admin đang cập nhật...</small>
        </div>
      </section>
    );
  }

  const situationalItems = [
    { name: build.situational_1, image: build.situational_1_img },
    { name: build.situational_2, image: build.situational_2_img },
  ].filter((item) => item.name || item.image);

  return (
    <section id="build" className={styles.sectionCard}>
      <div className={styles.sectionHeading}>
        <h2>{build.build_name || 'Recommended Build'}</h2>
        <span>Win Rate {Number(build.win_rate || 0).toFixed(1)}%</span>
      </div>
      <div className={styles.itemPath}>
        {items.map((number, index) => (
          <div className={styles.itemStep} key={number}>
            <div className={styles.itemBox}>
              {build[`item_${number}_img`] && <img src={build[`item_${number}_img`]} alt={build[`item_${number}`]} title={build[`item_${number}`]} />}
              <small>{build[`item_${number}`]}</small>
            </div>
            {index < items.length - 1 && <b aria-hidden="true">→</b>}
          </div>
        ))}
        <div className={styles.bootsBox}>
          {build.boots_img && <img src={build.boots_img} alt={build.boots} title={build.boots} />}
          <small>{build.boots}</small>
        </div>
      </div>
      {situationalItems.length > 0 && (
        <div className={styles.situationalItems}>
          <strong>Situational Items</strong>
          {situationalItems.map((item) => (
            <img key={item.name} src={item.image} alt={item.name} title={item.name} />
          ))}
        </div>
      )}
      <p className={styles.patchText}>Patch {build.patch}</p>
      {build.note && <p className={styles.noteText}>{build.note}</p>}
      <CoreBuildSection build={build} />
    </section>
  );
}

export default BuildSection;
