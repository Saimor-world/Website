import styles from './FounderName.module.css';

/** Der Gründer, typografisch gesetzt: kein Monogramm, keine nachgemachte Handschrift. */
export default function FounderName({ locale }: { locale: 'de' | 'en' }) {
  return <div className={styles.name} data-founder-name>
    <p className={styles.first}>Marius</p>
    <p className={styles.last}>Fahrländer</p>
    <span className={styles.rule} aria-hidden="true" />
    <p className={styles.role}>{locale === 'de' ? 'Gründer · SAIMÔR · Stuttgart' : 'Founder · SAIMÔR · Stuttgart'}</p>
  </div>;
}
