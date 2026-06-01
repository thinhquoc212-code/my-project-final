import { memo } from 'react';
import styles from './FilterSidebar.module.css';

const lanes = [
  { value: '', label: 'All Roles' },
  { value: 'TOP', label: 'Top', icon: '⚔', color: '#EF4444' },
  { value: 'JUNGLE', label: 'Jungle', icon: '♣', color: '#22C55E' },
  { value: 'MID', label: 'Mid', icon: 'ϟ', color: '#A78BFA' },
  { value: 'ADC', label: 'ADC', icon: '⌁', color: '#60A5FA' },
  { value: 'SUPPORT', label: 'Support', icon: '⬟', color: '#FBBF24' },
];

const difficulties = [
  { value: '', label: 'All Levels' },
  { value: 'beginner', label: 'Beginner', badge: 'Starter', tone: 'green' },
  { value: 'intermediate', label: 'Intermediate', badge: 'Core', tone: 'yellow' },
  { value: 'advanced', label: 'Advanced', badge: 'Master', tone: 'red' },
];

const sorts = [
  { value: 'popular', label: 'Most Popular' },
  { value: 'newest', label: 'Newest' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'free', label: 'Free First' },
];

function FilterSidebar({ filters, onChange, onReset }) {
  function updateFilter(key, value) {
    onChange({ ...filters, [key]: value });
  }

  return (
    <aside className={styles.sidebar}>
      <section className={styles.filterCard}>
        <h3>Lane</h3>
        <div className={styles.optionStack}>
          {lanes.map((lane) => (
            <button
              key={lane.label}
              type="button"
              className={filters.lane === lane.value ? styles.activeLane : ''}
              onClick={() => updateFilter('lane', lane.value)}
            >
              {lane.icon && <span style={{ color: lane.color }}>{lane.icon}</span>}
              <b>{lane.label}</b>
            </button>
          ))}
        </div>
      </section>

      <section className={styles.filterCard}>
        <h3>Difficulty</h3>
        <div className={styles.radioStack}>
          {difficulties.map((item) => (
            <button
              key={item.label}
              type="button"
              className={filters.difficulty === item.value ? styles.activeRadio : ''}
              onClick={() => updateFilter('difficulty', item.value)}
            >
              <span className={styles.radioCircle} />
              <b>{item.label}</b>
              {item.badge && <em className={styles[item.tone]}>{item.badge}</em>}
            </button>
          ))}
        </div>
      </section>

      <section className={styles.filterCard}>
        <h3>Sort By</h3>
        <div className={styles.radioStack}>
          {sorts.map((item) => (
            <button
              key={item.value}
              type="button"
              className={filters.sort === item.value ? styles.activeRadio : ''}
              onClick={() => updateFilter('sort', item.value)}
            >
              <span className={styles.radioCircle} />
              <b>{item.label}</b>
            </button>
          ))}
        </div>
      </section>

      <button type="button" className={styles.resetButton} onClick={onReset}>
        Clear Filters
      </button>
    </aside>
  );
}

export default memo(FilterSidebar);
