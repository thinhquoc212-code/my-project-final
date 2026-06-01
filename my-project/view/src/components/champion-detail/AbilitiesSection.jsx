import { useEffect, useState } from 'react';
import styles from '../../pages/ChampionDetailPage.module.css';

function AbilitiesSection({ abilities = [] }) {
  const [selectedKey, setSelectedKey] = useState(abilities[0]?.ability_key || 'P');
  const selected = abilities.find((ability) => ability.ability_key === selectedKey) || abilities[0];

  useEffect(() => {
    setSelectedKey(abilities[0]?.ability_key || 'P');
  }, [abilities]);

  if (!selected) {
    return (
      <section id="abilities" className={styles.sectionCard}>
        <div className={styles.emptyDetailState}>
          <span>⚡</span>
          <strong>Chưa có dữ liệu kỹ năng</strong>
          <small>Admin đang cập nhật...</small>
        </div>
      </section>
    );
  }

  return (
    <section id="abilities" className={styles.sectionCard}>
      <div className={styles.sectionHeading}>
        <h2>Abilities</h2>
      </div>
      <div className={styles.abilityTabs}>
        {abilities.map((ability) => (
          <button
            key={ability.ability_key}
            type="button"
            className={ability.ability_key === selected.ability_key ? styles.activeAbility : ''}
            onClick={() => setSelectedKey(ability.ability_key)}
          >
            <img src={ability.image_url} alt={ability.name} />
            <span>{ability.ability_key}</span>
          </button>
        ))}
      </div>
      <article className={styles.abilityDetail}>
        <img src={selected.image_url} alt={selected.name} />
        <div>
          <h3><span>{selected.ability_key}</span>{selected.name}</h3>
          <p>{selected.description}</p>
          <div className={styles.abilityStats}>
            <span>Cooldown <strong>{selected.cooldown}</strong></span>
            <span>Cost <strong>{selected.cost}</strong></span>
            <span>Range <strong>{selected.range}</strong></span>
          </div>
        </div>
      </article>
    </section>
  );
}

export default AbilitiesSection;
