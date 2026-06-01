import styles from './LaneFilter.module.css';

const lanes = [
  {
    value: 'TOP',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 19 19 5v5h-3V8.8L8.8 16H10v3H5Z" />
      </svg>
    ),
  },
  {
    value: 'JUNGLE',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3c2.8 2.3 4.2 4.9 4.2 7.8 2.1-.8 3.7-.7 4.8.2-1 3.2-2.9 5.2-5.8 6 .2 1.4.1 2.8-.4 4H9.2c-.5-1.2-.6-2.6-.4-4-2.9-.8-4.8-2.8-5.8-6 1.1-.9 2.7-1 4.8-.2C7.8 7.9 9.2 5.3 12 3Z" />
      </svg>
    ),
  },
  {
    value: 'MID',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 4h13v13h-3V9.1L6.1 20 4 17.9 14.9 7H7V4Z" />
      </svg>
    ),
  },
  {
    value: 'ADC',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 20V7h3v7.9L17.9 4 20 6.1 9.1 17H17v3H4Z" />
      </svg>
    ),
  },
  {
    value: 'SUPPORT',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3 5 6v5c0 4.5 2.8 8.6 7 10 4.2-1.4 7-5.5 7-10V6l-7-3Zm0 5 2 3h-4l2-3Zm-3 6h6v2H9v-2Z" />
      </svg>
    ),
  },
];

function LaneFilter({ selectedLane, onSelectLane }) {
  return (
    <div className={styles.laneFilter}>
      {lanes.map((lane) => (
        <button
          key={lane.value}
          type="button"
          className={selectedLane === lane.value ? styles.active : styles.inactive}
          onClick={() => onSelectLane(lane.value)}
        >
          <span className={styles.iconBox}>{lane.icon}</span>
          <span>{lane.value}</span>
        </button>
      ))}
    </div>
  );
}

export default LaneFilter;
