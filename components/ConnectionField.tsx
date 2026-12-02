import Link from 'next/link';
import MoraGuide from './MoraGuide';
import styles from './ConnectionField.module.css';
export default function ConnectionField({locale}:{locale:'de'|'en'}){
 const de=locale==='de';
 return <div className={styles.field} data-mora-encounter>
  <div className={styles.encounter}><div className={styles.orbitLines} aria-hidden="true"><i/><i/><i/></div><MoraGuide locale={locale} appearance="jade"/><strong>MÔRA</strong><p>{de?'Eine Intelligenz. Im Zusammenhang deiner Arbeit.':'One intelligence, grounded in your work.'}</p></div>
  <div className={styles.footer}><span>CORE / {de?'VERBUNDENE ARBEIT':'CONNECTED WORK'}</span><Link href={`${de?'':'/en'}/mora/deep-view?from=portal`}>{de?'Schwelle betreten':'Cross the threshold'} ↗</Link></div>
 </div>;
}