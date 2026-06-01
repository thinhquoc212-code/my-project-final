import styles from './Skeleton.module.css';

function Skeleton({ className = '', count = 1 }) {
  return Array.from({ length: count }).map((_, index) => (
    <div
      key={index}
      className={`${styles.skeleton} ${className}`}
      aria-hidden="true"
    />
  ));
}

export default Skeleton;
