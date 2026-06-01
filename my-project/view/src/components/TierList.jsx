import { useMemo } from 'react';
import ChampionCard from './ChampionCard';
import Skeleton from './Skeleton';
import styles from './TierList.module.css';

const tiers = ['S', 'A', 'B', 'C'];

function TierList({ data, isLoading, highlightedChampionId }) {
  const groupedData = useMemo(() => {
    if (Array.isArray(data)) {
      return tiers.reduce((result, tier) => {
        result[tier] = data.filter((champion) => champion.tier === tier);
        return result;
      }, {});
    }

    return tiers.reduce((result, tier) => {
      result[tier] = data?.[tier] || [];
      return result;
    }, {});
  }, [data]);

  if (isLoading) {
    return (
      <div className={styles.tierList}>
        {tiers.map((tier) => (
          <div key={tier} className={styles.row}>
            <div className={`${styles.badge} ${styles[`tier${tier}`]}`}>{tier}</div>
            <div className={styles.cards}>
              <Skeleton className={styles.skeletonCard} count={6} />
            </div>
          </div>
        ))}
      </div>
    );
  }

  const visibleTiers = tiers.filter((tier) => groupedData[tier].length > 0);

  if (!visibleTiers.length) {
    return (
      <div className={styles.emptyState}>
        Không có tướng nào đang hiển thị cho lane này.
      </div>
    );
  }

  return (
    <div className={styles.tierList}>
      {visibleTiers.map((tier) => (
        <div key={tier} className={styles.row}>
          <div className={`${styles.badge} ${styles[`tier${tier}`]}`}>{tier}</div>
          <div className={styles.cards}>
            {groupedData[tier].map((champion) => (
              <ChampionCard
                key={champion.id}
                champion={champion}
                isHighlighted={champion.id === highlightedChampionId}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default TierList;
