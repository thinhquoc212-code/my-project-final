import styles from '../../pages/ChampionDetailPage.module.css';

const skills = ['Q', 'W', 'E', 'R'];
const colors = {
  Q: styles.skillQ,
  W: styles.skillW,
  E: styles.skillE,
  R: styles.skillR,
};

function SkillOrderSection({ skillOrder }) {
  if (!skillOrder) {
    return (
      <section id="skill-order" className={styles.sectionCard}>
        <div className={styles.emptyDetailState}>
          <span>📊</span>
          <strong>Chưa có dữ liệu skill order cho lane này</strong>
          <small>Admin đang cập nhật...</small>
        </div>
      </section>
    );
  }

  let levels = {};
  try {
    levels = typeof skillOrder.levels === 'string'
      ? JSON.parse(skillOrder.levels)
      : skillOrder.levels || {};
  } catch {
    levels = {};
  }

  return (
    <section id="skill-order" className={styles.sectionCard}>
      <div className={styles.sectionHeading}>
        <h2>Skill Order</h2>
        <span>{skillOrder.skill_priority}</span>
      </div>
      <div className={styles.skillTable}>
        <div className={styles.levelHeader} />
        {Array.from({ length: 18 }).map((_, index) => (
          <b key={index}>{index + 1}</b>
        ))}
        {skills.map((skill) => (
          <div className={styles.skillLine} key={skill}>
            <strong>{skill}</strong>
            {Array.from({ length: 18 }).map((_, index) => {
              const level = String(index + 1);
              const isActive = levels?.[level] === skill;
              return (
                <span
                  key={level}
                  className={isActive ? colors[skill] : ''}
                >
                  {isActive ? skill : ''}
                </span>
              );
            })}
          </div>
        ))}
      </div>
      {skillOrder.note && <p className={styles.noteText}>{skillOrder.note}</p>}
    </section>
  );
}

export default SkillOrderSection;
