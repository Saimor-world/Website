import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import styles from './SaimorShowcase.module.css';

export default function SaimorShowcase({locale}:{locale:'de'|'en'}){
 const de=locale==='de';
 const t=(a:string,b:string)=>de?a:b;
 return <section id="products" className={styles.section} aria-labelledby="products-title">
 <div className={styles.inner}>
 <header className={styles.header}><span className={styles.eyebrow}>SAIMÔR / {t('DIE ARBEITSWELTEN','THE WORK WORLDS')}</span><h2 id="products-title">{t('Zwei Arbeitswelten. Ein gemeinsames Fundament.','Two work worlds. One shared foundation.')}</h2><p>{t('Zwei unterschiedliche Arten zu arbeiten. Ein gemeinsames Verständnis von Technologie.','Two distinct environments. One intelligence architecture, designed for the way different people work.')}</p></header>
 <article className={styles.product} data-product="os">
 <figure className={styles.productArt}><img src="/brand/worlds/os-universe.webp" alt={t('Landschaft aus dem SAIMÔR OS Universum','Landscape from the SAIMÔR OS universe')} loading="lazy"/><figcaption>{t('Originalmotiv aus dem OS · keine Bildschirmaufnahme','Original OS world artwork · not a screenshot')}</figcaption></figure><div className={styles.productIdentity}><span className={styles.productIndex}>01 / {t('FLAGGSCHIFF · FÜR UNTERNEHMEN','FLAGSHIP · FOR INDEPENDENT BUSINESS')}</span><h3>SAIMÔR OS</h3><span className={styles.productType}>{t('Das semantische Betriebssystem','The semantic operating system')}</span></div>
 <div className={styles.productDescription}><h4>{t('Ein Arbeitsraum für dein Unternehmen.','An organisation is more than its software.')}</h4><p>{t('Termine, Nachrichten, Aufgaben und Wissen bleiben im Zusammenhang deines Unternehmens. MÔRA begleitet dich dabei.','Departments, teams and people have their own workspaces. CORE connects the organisational context; MÔRA supports work within it. Permissions and approvals remain part of the system.')}</p>
 <div className={styles.structure} aria-label={t('Produktprinzip, keine Benutzeroberfläche','Product principle, not a user interface')}><span>CORE</span><span>→</span><span>MÔRA</span><span>→</span><span>{t('Arbeitsräume','Workspaces')}</span></div>
 <p className={styles.disclaimer}>{t('In Entwicklung · die echte Oberfläche ist über den Produktzugang erreichbar.','In development · the actual interface is available through the product entry.')}</p>
 <div className={styles.actions}><Link href="https://hq.saimor.world/os">{t('OS öffnen · Anmeldung','Open OS · sign in')} <ArrowUpRight size={17} aria-hidden="true"/></Link><Link href={de?'/demo':'/demo?lang=en'}>{t('Demo ausprobieren','Try the demo')} <ArrowUpRight size={17} aria-hidden="true"/></Link><Link href={de?'/mora':'/en/mora'}>{t('MÔRA im Detail entdecken','Explore MÔRA')} <ArrowUpRight size={17} aria-hidden="true"/></Link></div></div>
 </article>
 <article className={styles.product} data-product="yori">
 <figure className={styles.productArt}><img src="/brand/worlds/yori-kyoto.jpg" alt={t('Japanischer Teeraum mit Tatami und warmem Tageslicht','Japanese tea room with tatami and warm daylight')} loading="lazy"/><figcaption>{t('Raumfotografie aus dem YORI-Originalbestand · keine Bildschirmaufnahme','Room photography from the YORI product assets · not a screenshot')}</figcaption></figure><div className={styles.productIdentity}><span className={styles.productIndex}>02 / CREATIVE HOUSE</span><h3>YORI <span className={styles.kanji} lang="ja">縁</span></h3><span className={styles.productType}>{t('Ein japanisches Haus für kreative Arbeit.','A Japanese house for creative work.')}</span></div>
 <div className={styles.productDescription}><h4>{t('Arbeit bekommt einen Ort.','Work finds a home.')}</h4><p>{t('Schreibtisch, Werkstatt und Kontor geben deinen Ideen, Inhalten und Entscheidungen einen eigenen Ort.','Thoughts, appointments and decisions belong at the desk. Ideas and content take shape in the workshop. The office holds the business side of your creative work. Every room has its own purpose.')}</p>
 <div className={styles.roomNames}><span>{t('Schreibtisch','Desk')}</span><span>{t('Werkstatt','Workshop')}</span><span>{t('Kontor','Office')}</span></div><p className={styles.disclaimer}>{t('Creative House · Pilot in Entwicklung','Creative House · pilot in development')}</p>
 <div className={styles.actions}><Link href={de?'/yori':'/en/yori'}>{t('Das YORI-Haus entdecken','Explore the YORI house')} <ArrowUpRight size={17} aria-hidden="true"/></Link></div></div>
 </article>
 </div></section>;
}