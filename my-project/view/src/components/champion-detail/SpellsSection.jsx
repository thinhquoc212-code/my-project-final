import styles from '../../pages/ChampionDetailPage.module.css';

function SpellsSection({ spells }) {
  if (!spells) {
    return (
      <section id="spells" className={styles.sectionCard}>
        <div className={styles.emptyDetailState}>
          <span>✨</span>
          <strong>Chưa có dữ liệu spell cho lane này</strong>
          <small>Admin đang cập nhật...</small>
        </div>
      </section>
    );
  }

  return (
    <section id="spells" className={styles.sectionCard}>
      <div className={styles.sectionHeading}>
        <h2>Summoner Spells</h2>
        <span>Win Rate {Number(spells.win_rate || 0).toFixed(1)}%</span>
      </div>
      <div className={styles.spellGrid}>
        <div>
          <img src={spells.spell_1_img} alt={spells.spell_1} />
          <span>{spells.spell_1}</span>
        </div>
        <div>
          <img src={spells.spell_2_img} alt={spells.spell_2} />
          <span>{spells.spell_2}</span>
        </div>
      </div>
      {spells.note && <p className={styles.noteText}>{spells.note}</p>}
    </section>
  );
}

export default SpellsSection;
