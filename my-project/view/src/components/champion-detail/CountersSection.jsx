import styles from '../../pages/ChampionDetailPage.module.css';

function CounterList({ title, items, type }) {
  return (
    <article>
      <h3 className={type === 'good' ? styles.goodTitle : styles.badTitle}>
        {type === 'good' ? '✓' : '✗'} {title}
      </h3>
      <div className={styles.counterList}>
        {items.length === 0 && <p className={styles.noteText}>Chưa có dữ liệu</p>}
        {items.slice(0, 5).map((champion) => (
          <div key={`${type}-${champion.id}`}>
            <img src={champion.image_url} alt={champion.name} />
            <span>{champion.name}</span>
            <strong>{Number(champion.win_rate_vs).toFixed(1)}%</strong>
          </div>
        ))}
      </div>
    </article>
  );
}

function CountersSection({ counters }) {
  const strongAgainst = counters?.strongAgainst || [];
  const weakAgainst = counters?.weakAgainst || [];

  if (strongAgainst.length === 0 && weakAgainst.length === 0) {
    return (
      <section id="counters" className={styles.sectionCard}>
        <div className={styles.emptyDetailState}>
          <span>⚔</span>
          <strong>Chưa có dữ liệu counter</strong>
          <small>Admin đang cập nhật...</small>
        </div>
      </section>
    );
  }

  return (
    <section id="counters" className={styles.sectionCard}>
      <div className={styles.sectionHeading}>
        <h2>Counters</h2>
      </div>
      <div className={styles.countersGrid}>
        <CounterList title="Mạnh hơn" type="good" items={strongAgainst} />
        <CounterList title="Yếu hơn" type="bad" items={weakAgainst} />
      </div>
    </section>
  );
}

export default CountersSection;
