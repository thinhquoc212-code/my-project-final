import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

const exploreLinks = [
  ['Browse', '/'],
  ['Courses', '/courses'],
  ['About Us', '/about'],
  ['Tier List', '/'],
  ['Pricing', '/courses'],
  ['Careers', '/about'],
];

const connectLinks = [
  ['YouTube', '#'],
  ['Discord', '#'],
  ['Facebook', '#'],
  ['Twitter', '#'],
];

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.columns}>
          <section className={styles.column}>
            <h2>Explore</h2>
            <nav aria-label="Footer explore">
              {exploreLinks.map(([label, href]) => (
                <Link key={label} to={href}>{label}</Link>
              ))}
            </nav>
          </section>

          <section className={styles.column}>
            <h2>Support</h2>
            <nav aria-label="Footer support">
              <a href="mailto:support@lolguide.local">support@lolguide.local</a>
            </nav>
          </section>

          <section className={styles.column}>
            <h2>Connect</h2>
            <nav aria-label="Footer connect">
              {connectLinks.map(([label, href]) => (
                <a key={label} href={href}>{label}</a>
              ))}
            </nav>
          </section>
        </div>

        <div className={styles.bottom}>
          <p>
            We also teach <span>Valorant</span>, <span>Wild Rift</span>, <span>Classic</span>, and <span>Teamfight Tactics</span>!
          </p>
          <small>© 2026 LoL Guide. All rights reserved.</small>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
