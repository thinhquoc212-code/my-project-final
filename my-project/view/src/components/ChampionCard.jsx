import { memo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './ChampionCard.module.css';

const fallbackChampionImage = 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Ahri_0.jpg';

function toChampionSlug(name) {
  return encodeURIComponent(name.toLowerCase().replace(/\s+/g, '-').replace(/'/g, ''));
}

function ChampionCard({ champion, isHighlighted = false }) {
  const navigate = useNavigate();
  const [imageSrc, setImageSrc] = useState(champion.image_url || fallbackChampionImage);

  return (
    <article
      className={`${styles.card} ${isHighlighted ? styles.highlighted : ''}`}
      onClick={() => navigate(`/champion/${toChampionSlug(champion.name)}?lane=${champion.lane}`)}
      title={`${champion.name} - ${champion.lane} - Tier ${champion.tier}`}
    >
      <img
        src={imageSrc}
        alt={champion.name}
        loading="lazy"
        onError={() => setImageSrc(fallbackChampionImage)}
      />
      <h3>{champion.name}</h3>
    </article>
  );
}

export default memo(ChampionCard);
