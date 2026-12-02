import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import styles from './SaimorShowcase.module.css';

export default function SaimorShowcase({locale}:{locale:'de'|'en'}){
 const de=locale==='de';
 const t=(a:string,b:string)=>de?a:b;
 return <section id="products" className={styles.section} aria-labelledby="products-title">
 <div className={styles.inner}>
 <header className={styles.header}><span className={styles.eyebrow}>SAIMÔR / {t('DIE ARBEITSWELTEN','THE WORK WORLDS')}</span><h2 id="products-title">{t('Zwei Arbeitswelten. Ein gemeinsames Fundament.','Two work worlds. One shared foundation.')}</h2><p>{t('Organisationen und kreative Selbstständige arbeiten unterschiedlich. Deshalb entwickeln wir unterschiedliche Oberflächen auf derselben semantischen Grundlage.','Organisations and independent creatives work differently. We are building distinct interfaces on a shared semantic foundation.')}</p></header>
 <article className={styles.product} data-product="os">
 <div className={styles.productIdentity}><span className={styles.productIndex}>01 / {t('ORGANISATIONEN','ORGANISATIONS')}</span><h3>SAIMÔR OS</h3><span className={styles.productType}>{t('Das semantische Betriebssystem','The semantic operating system')}</span></div>
 <div className={styles.productDescription}><h4>{t('Eine Organisation ist mehr als ihre Software.','An organisation is more than its software.')}</h4><p>{t('Abteilungen, Teams und Menschen erhalten ihre eigenen Arbeitsräume. CORE verbindet den organisationalen Zusammenhang; MÔRA unterstützt die Arbeit mit diesem Kontext. Rechte und Freigaben bleiben Teil des Systems.','Departments, teams and people have their own workspaces. CORE connects the organisational context; MÔRA supports work within it. Permissions and approvals remain part of the system.')}</p>
 <div className={styles.structure} aria-label={t('Produktprinzip, keine Benutzeroberfläche','Product principle, not a user interface')}><span>CORE</span><span>→</span><span>MÔRA</span><span>→</span><span>{t('Arbeitsräume','Workspaces')}</span></div>
 <p className={styles.disclaimer}>{t('In Entwicklung · die echte Oberfläche ist über den Produktzugang erreichbar.','In development · the actual interface is available through the product entry.')}</p>
 <div className={styles.actions}><Link href="https://hq.saimor.world/os">{t('OS öffnen · Anmeldung','Open OS · sign in')} <ArrowUpRight size={17} aria-hidden="true"/></Link><Link href={de?'/demo':'/demo?lang=en'}>{t('Demo ausprobieren','Try the demo')} <ArrowUpRight size={17} aria-hidden="true"/></Link><Link href={de?'/mora':'/en/mora'}>{t('MÔRA im Detail entdecken','Explore MÔRA')} <ArrowUpRight size={17} aria-hidden="true"/></Link></div></div>
 </article>
 <article className={styles.product} data-product="yori">
 <div className={styles.productIdentity}><span className={styles.productIndex}>02 / CREATIVE HOUSE</span><h3>YORI <span className={styles.kanji} lang="ja">縁</span></h3><span className={styles.productType}>{t('Ein japanisches Haus für kreative Arbeit.','A Japanese house for creative work.')}</span></div>
 <div className={styles.productDescription}><h4>{t('Arbeit bekommt einen Ort.','Work finds a home.')}</h4><p>{t('Am Schreibtisch liegen Gedanken, Termine und Entscheidungen. In der Werkstatt entstehen Ideen und Inhalte. Im Kontor behältst du die wirtschaftliche Seite deiner kreativen Arbeit im Blick. Jeder Raum hat seine eigene Bedeutung.','Thoughts, appointments and decisions belong at the desk. Ideas and content take shape in the workshop. The office holds the business side of your creative work. Every room has its own purpose.')}</p>
 <div className={styles.roomNames}><span>{t('Schreibtisch','Desk')}</span><span>{t('Werkstatt','Workshop')}</span><span>{t('Kontor','Office')}</span></div><p className={styles.disclaimer}>{t('Creative House · Pilot in Entwicklung','Creative House · pilot in development')}</p>
 <div className={styles.actions}><Link href={de?'/yori':'/en/yori'}>{t('Das YORI-Haus entdecken','Explore the YORI house')} <ArrowUpRight size={17} aria-hidden="true"/></Link></div></div>
 </article>
 <div className={styles.studioRow}><div><span className={styles.productIndex}>03 / STUDIO</span><h3>{t('Etwas Eigenes vor?','Something in mind?')}</h3><p>{t('Beratung, Workshops und Umsetzung.','Consulting, workshops and implementation.')}</p></div><Link href={de?'/studio':'/en/studio'}>{t('Studio entdecken','Explore Studio')} <ArrowUpRight size={17} aria-hidden="true"/></Link></div>
 </div></section>;
}