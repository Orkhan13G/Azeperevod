import React,{useEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {ArrowUpRight,ArrowRight,ArrowUp,Menu,X,Mail,Phone,MapPin,Scale,FileText,Globe2,Landmark,BookOpen,Settings,IdCard,HeartPulse,MessageSquare,ShieldCheck,Clock3,CheckCircle2,ChevronDown,Check,ExternalLink,Cookie,LockKeyhole,BriefcaseBusiness,Linkedin,Facebook,Gavel,AppWindow,BookOpenText,Cog,ContactRound,Stethoscope,Mails} from 'lucide-react';
import edits from './edits.json';
import {translations} from './i18n';
import {contact,prices,paymentMethods,brandLogo} from './data';
import '@fontsource-variable/manrope';
import './style.css';
import {HeroFlow, FlagRibbon} from './HeroFlow';
import WorldGlobe from './WorldGlobe';
import './premium.css';
import './iteration2.css';
import LegalArt from './LegalArt';

// ============================================================
// 1. LANGUAGE & PAGE SETTINGS
// Three real URLs: / (Russian), /en/ (English), /az/ (Azerbaijani).
// ============================================================
const path=window.location.pathname;
const lang=path.startsWith('/en')?'en':path.startsWith('/az')?'az':'ru';
const t={...translations[lang], ...edits[lang]};
const city={ru:'Баку, Азербайджан',en:'Baku, Azerbaijan',az:'Bakı, Azərbaycan'}[lang];
const labels=['AZ','EN','RU'];
const languageLinks=['/az/','/en/','/'];
const ids=['top','services','about','prices','why','contact'];
const serviceIcons=[Gavel,AppWindow,Landmark,BookOpenText,Cog,ContactRound,Stethoscope,Mails];
const year=2026;

function Mark(){
 const [failed,setFailed]=useState(false);
 return <a href="#top" className="brand" aria-label={`Azeperevod.com — ${t.toTop}`}>
  {failed ? <span>Azeperevod.com</span> : <img className="brand-wordmark" src={brandLogo} alt="Azeperevod.com" width="800" height="307" onError={()=>setFailed(true)}/>}
 </a>
}
function Title({eyebrow,children,light=false}){return <div className={`section-heading ${light?'light':''}`}>{eyebrow&&<span className="overline">{eyebrow}</span>}<h2>{children}</h2></div>}
function Language(){return <div className="lang-switch" aria-label="Language / Язык / Dil">{labels.map((label,i)=><a key={label} onClick={()=>{document.cookie=`aze_language=${label.toLowerCase()}; Path=/; Max-Age=31536000; SameSite=Lax; Secure`}} href={languageLinks[i]} lang={label.toLowerCase()==='ru'?'ru':label.toLowerCase()} className={(label.toLowerCase()===lang)?'selected':''} aria-current={label.toLowerCase()===lang?'page':undefined}><img src={`/assets/flags/${["az","gb","ru"][i]}.svg`} alt="" width="20" height="15"/><span>{label}</span></a>)}</div>}
function Header(){const [mobile,setMobile]=useState(false);
// Close mobile navigation with Escape, including for keyboard users.
useEffect(()=>{if(!mobile)return;const close=e=>{if(e.key==='Escape')setMobile(false)};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[mobile]);
return <header id="top" className="header"><div className="container header-in"><Mark/><nav id="primary-navigation" className={mobile?'nav nav-open':'nav'} aria-label="Main navigation">{t.nav.map((item,i)=><a onClick={()=>setMobile(false)} key={item} href={'#'+ids[i]}>{item}</a>)}</nav><div className="header-right"><Language/><button className="menu-toggle" aria-expanded={mobile} aria-controls="primary-navigation" aria-label={mobile?t.close:t.menu} onClick={()=>setMobile(!mobile)}>{mobile?<X/>:<Menu/>}</button></div></div></header>}
function Hero(){return <section className="hero"><div className="container hero-inner"><div className="hero-copy"><h1><span>{t.heroA}</span><strong>{t.heroB}</strong></h1></div></div><FlagRibbon lang={lang}/></section>}
function Services(){return <section id="services" className="services-section section-pad"><div className="container">
 <div className="heading-flex"><Title>{t.servicesTitle}</Title></div>
 <div className="services-layout"><div className="services-grid">{t.services.map((service,i)=>{const Icon=serviceIcons[i];return <article key={service} className="service-card"><div className="service-icon"><Icon size={32} strokeWidth={1.8}/></div><h3>{service}</h3><p>{t.serviceDesc[i]}</p></article>})}</div>
 <a className="legal-feature" href="https://yuristvbaku.com/" target="_blank" rel="noopener noreferrer"><span className="overline">{t.legalTag}</span><LegalArt/><h3>{t.legalTitle}</h3><span className="legal-link">{t.legalMore}<ArrowUpRight size={18}/></span></a></div>
 </div></section>}
function About(){const aboutFactIcons=[Clock3,BriefcaseBusiness,Scale];return <section id="about" className="about-section section-pad"><div className="container about-layout"><div className="portrait-card"><img className="portrait-photo" width={1280} height={1280} src="/assets/zaur-20261211.jpg" alt={t.aboutTitle} loading="lazy" onError={e=>{e.currentTarget.parentElement.classList.add("portrait-no-photo")}}/><div className="portrait-corner"><Scale size={26}/></div></div><div className="about-copy"><div className="about-head"><Title>{t.aboutTitle}</Title><div className="about-rule" aria-hidden="true"/><div className="about-facts">{t.aboutFacts.map((fact,index)=>{const Icon=aboutFactIcons[index]||CheckCircle2;return <span key={fact} className="about-fact"><Icon size={15}/>{fact}</span>})}</div></div><div className="about-body">{t.aboutText.split("\n\n").map((paragraph,index)=><p key={index}>{paragraph}</p>)}</div></div></div></section>}
function Prices(){return <section id="prices" className="price-section section-pad"><div className="container"><div className="heading-flex"><Title>{t.pricingTitle}</Title></div><div className="table-scroll"><table className="price-table"><thead><tr><th>{t.priceLang}</th><th>{t.priceFrom}</th><th>{t.priceTo}</th></tr></thead><tbody>{prices.map(row=><tr key={row.id}><td>{row[lang]}</td><td><span className="price-amount">{row.from.toLocaleString(lang==='ru'?'ru-RU':'en-US')}</span> <span className="price-unit">{t.page}</span></td><td><span className="price-amount">{row.to.toLocaleString(lang==='ru'?'ru-RU':'en-US')}</span> <span className="price-unit">{t.page}</span></td></tr>)}{[t.handwritten,t.urgent].map(label=><tr className="surcharge-row" key={label}><td>{label}</td><td colSpan={2}>{t.extraRate}</td></tr>)}</tbody></table></div><div className="price-details"><div><Check size={19}/><span>{t.pageRule}<sup>*</sup><small className="rate-note">* {t.pricingIntro}</small></span></div><div><Check size={19}/><span>{t.discount}</span></div></div></div></section>}
// ============================================================
// 6. WHY CHOOSE US — four benefits. Client logos and letters retired.
// ============================================================
function Why(){return <section id="why" className="clients-section section-pad"><div className="container"><div className="why-wrap"><Title>{t.whyTitle}</Title><div className="why-grid">{t.why.map((description,i)=><article key={i} className="why-card"><h3>{t.whyHeadings[i]}</h3><p>{description}</p></article>)}</div></div></div></section>}
function Payments(){return <section className="payment-section" aria-labelledby="payment-title"><div className="container payment-inner"><h2 id="payment-title">{t.paymentsTitle}</h2><div className="payments-logos">{paymentMethods.map(method=><img key={method.id} className={'payment-logo payment-logo-'+method.id} src={method.src} alt={method.label} width={method.width} height={method.height} loading="lazy"/>)}</div></div></section>}
// ============================================================
// 9. FOOTER & ACCESSIBLE INFORMATION DIALOGS
// Keep focus inside a dialog, close with Escape and restore focus.
// ============================================================
function Footer(){
 const [privacy,setPrivacy]=useState(false);
 const [cookieOpen,setCookieOpen]=useState(false);
 const [accessOpen,setAccessOpen]=useState(false);
 const [termsOpen,setTermsOpen]=useState(false);
 const dialogRef=useRef(null);
 const previousFocus=useRef(null);
 const opened=privacy||cookieOpen||accessOpen||termsOpen;
 const close=()=>{setPrivacy(false);setCookieOpen(false);setAccessOpen(false);setTermsOpen(false)};
 useEffect(()=>{
  if(!opened)return;
  previousFocus.current=document.activeElement;
  const previousOverflow=document.body.style.overflow;
  document.body.style.overflow='hidden';
  dialogRef.current?.querySelector('button')?.focus();
  const onKey=e=>{
   if(e.key==='Escape'){e.preventDefault();close();return}
   if(e.key!=='Tab'||!dialogRef.current)return;
   const nodes=[...dialogRef.current.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),[tabindex]:not([tabindex="-1"])')];
   if(!nodes.length)return;
   const first=nodes[0],last=nodes[nodes.length-1];
   if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
   else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  };
  document.addEventListener('keydown',onKey);
  return()=>{document.removeEventListener('keydown',onKey);document.body.style.overflow=previousOverflow;previousFocus.current?.focus?.()}
 },[opened]);
 const accessTitle=lang==='ru'?'Доступность сайта':lang==='az'?'Saytın əlçatanlığı':'Website accessibility';
 const accessText=lang==='ru'?'Мы стремимся сделать сайт удобным для всех посетителей, в том числе для пользователей клавиатуры и вспомогательных технологий. Мы учитываем рекомендации WCAG 2.2, но полная проверка соответствия пока не проведена. Если вы обнаружили проблему доступности, напишите на info@azeperevod.ru с описанием страницы и проблемы. Мы постараемся предложить доступный способ получения информации.':lang==='az'?'Saytın bütün ziyarətçilər üçün rahat olmasına çalışırıq. WCAG 2.2 tövsiyələrini nəzərə alırıq, lakin tam uyğunluq yoxlaması hələ aparılmayıb. Əlçatanlıq problemi barədə info@azeperevod.ru ünvanına yazın.':'We aim to make this website usable by everyone, including keyboard and assistive-technology users. We follow WCAG 2.2 guidance where possible, but a full accessibility assessment has not yet been completed. Please report accessibility barriers to info@azeperevod.ru; we will try to offer an accessible alternative.';
 return <><footer id="footer" className="footer"><span id="contact" className="contact-anchor"/>
  <div className="container footer-layout">
   <div className="footer-logo"><Mark/></div>
   <div className="footer-address">
    <strong className="footer-name">Azeperevod</strong>
    <address>{city}<br/><a href={'https://wa.me/'+contact.phone.replace(/\D/g,'')} target="_blank" rel="noopener noreferrer">{contact.phoneLabel}</a></address>
   </div>
   <a className="footer-email" href={'mailto:'+contact.email}>{contact.email}</a>
   <nav className="footer-socials" aria-label={lang==='ru'?'Социальные сети':lang==='az'?'Sosial şəbəkələr':'Social media'}>{contact.social.map(social=><a key={social.label} href={social.url} target="_blank" rel="noopener noreferrer" aria-label={social.label}>{social.label==='LinkedIn'?<Linkedin size={22}/>:social.label==='Facebook'?<Facebook size={22}/>:<img src="/assets/vk.svg" width="24" height="24" alt=""/>}</a>)}</nav>
   <div className="footer-policies"><button onClick={()=>setTermsOpen(true)}>{t.termsTitle}</button><button onClick={()=>setPrivacy(true)}>{lang==='ru'?'Конфиденциальность и cookies':lang==='az'?'Məxfilik və kukilər':'Privacy & Cookies'}</button><button onClick={()=>setAccessOpen(true)}>{lang==='ru'?'Доступность':lang==='az'?'Əlçatanlıq':'Accessibility'}</button></div>
   <small className="footer-copyright">© {year} {contact.name}. {t.rights}</small>
  </div>
 </footer>{opened&&<div className="modal-back" onMouseDown={e=>{if(e.target===e.currentTarget)close()}}><div ref={dialogRef} className="modal" role="dialog" aria-modal="true" aria-labelledby="site-dialog-title"><button className="modal-close" onClick={close} aria-label={t.close}><X size={20}/></button><h2 id="site-dialog-title">{termsOpen?t.termsTitle:accessOpen?accessTitle:privacy?t.privacyTitle:t.cookieTitle}</h2><div className="policy-copy">{(termsOpen?t.termsBody:accessOpen?accessText:privacy?t.privacyBody+"\n\n"+t.cookieText:t.cookieText).split("\n\n").map((paragraph,i)=><p key={i}>{paragraph}</p>)}</div></div></div>}</>
}
function SEO(){useEffect(()=>{document.documentElement.lang=lang;const data={'@context':'https://schema.org','@type':'ProfessionalService',name:'Zaur Bayramov — AZEPEREVOD',url:'https://azeperevod.netlify.app/',email:contact.email,telephone:contact.phone,address:{'@type':'PostalAddress',addressLocality:'Baku',addressCountry:'AZ'},availableLanguage:['Russian','Azerbaijani','English'],hasOfferCatalog:{'@type':'OfferCatalog',name:'Translation services',itemListElement:t.services.map(name=>({'@type':'OfferCatalog',name}))}};let s=document.createElement('script');s.type='application/ld+json';s.textContent=JSON.stringify(data);document.head.appendChild(s);return ()=>s.remove()},[]);return null}
// ============================================================
// 10. MOTION AND PAGE ASSEMBLY
// Observe individual elements. Content remains readable if JS is slow.
// ============================================================
function Motion(){useEffect(()=>{
 // Retire the obsolete future-analytics consent preference from previous versions.
 try{localStorage.removeItem('azeperevod_cookie_v1')}catch{}
 if(window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
 const elements=document.querySelectorAll('.service-card,.why-card,.price-mobile-item,.portrait-card,.references,.heading-flex');
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
   if(entry.isIntersecting){entry.target.classList.add('motion-visible');observer.unobserve(entry.target)}
 }),{threshold:0.06,rootMargin:'0px 0px -24px 0px'});
 elements.forEach(el=>observer.observe(el));
 return ()=>observer.disconnect();
},[]);return null}
function App(){return <><SEO/><Motion/><a className="skip-link" href="#services">{lang==='ru'?'Перейти к содержимому':lang==='az'?'Məzmuna keç':'Skip to content'}</a><HeroFlow/><Header/><main><Hero/><Services/><WorldGlobe lang={lang}/><About/><Prices/><Why/><Payments/></main><Footer/><BackToTop/></>}
createRoot(document.getElementById('root')).render(<App/>);

//Bismillah
//Allah xeyirli və düşərli etsin
function BackToTop(){
 const [visible,setVisible]=useState(false);
 useEffect(()=>{
  const observer=new IntersectionObserver(([entry])=>setVisible(!entry.isIntersecting));
  observer.observe(document.querySelector('.header'));
  return ()=>observer.disconnect();
 },[]);
 return visible ? <a className="floating-top" href="#top" aria-label={t.toTop}><ArrowUp size={23}/></a> : null;
}
