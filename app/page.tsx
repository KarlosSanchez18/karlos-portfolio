"use client";

import Image from "next/image";
import { useLayoutEffect, useState, type ReactNode } from "react";
import { contact, contactLinks } from "@/components/contact-links";
import { locales, localeStorageKey, type Copy, type Locale } from "@/components/locales";

const projects = [
  { id: "utmzap", number: "01", image: "/images/utmzap-overview.webp", width: 1484, height: 1060 },
  { id: "sophie", number: "02", image: "/images/sophie-call.webp", width: 1349, height: 825 },
  { id: "browser-automation", number: "03" },
];

function Arrow({ down = false }: { down?: boolean }) {
  return <span aria-hidden="true" className="link-arrow">{down ? "↘" : "↗"}</span>;
}

// Reserve natural wrapping for both languages; only the active text is visible
// or exposed to assistive technology. Switching never moves the surrounding UI.
function LocalizedText({ locale, en, pt }: { locale: Locale; en: ReactNode; pt: ReactNode }) {
  if (typeof en === "string" && en === pt) return en;
  return <span className="localized-text">
    <span lang="en" aria-hidden={locale !== "en" ? true : undefined} style={{ visibility: locale === "en" ? "visible" : "hidden" }}>{en}</span>
    <span lang="pt-BR" aria-hidden={locale !== "pt" ? true : undefined} style={{ visibility: locale === "pt" ? "visible" : "hidden" }}>{pt}</span>
  </span>;
}

export default function Home() {
  const [locale, setLocale] = useState<Locale>("en");
  const [ready, setReady] = useState(false);
  const t = locales[locale];
  const links = contactLinks(locale);
  const copy = (select: (text: Copy) => ReactNode) => <LocalizedText locale={locale} en={select(locales.en)} pt={select(locales.pt)} />;

  useLayoutEffect(() => {
    let selected: Locale = navigator.language.toLowerCase().startsWith("pt") ? "pt" : "en";
    try {
      const saved = localStorage.getItem(localeStorageKey);
      if (saved === "pt" || saved === "en") selected = saved;
    } catch { /* Browser language still works when storage is unavailable. */ }
    setLocale(selected);
    setReady(true);
  }, []);
  useLayoutEffect(() => { document.documentElement.lang = locale === "pt" ? "pt-BR" : "en"; }, [locale]);

  function changeLanguage(next: Locale) {
    setLocale(next);
    try { localStorage.setItem(localeStorageKey, next); } catch { /* Switching works without storage. */ }
  }

  function socialLinks(buttons = false) {
    return <div className={buttons ? "social-buttons" : "social-links"}>
      <a className={buttons ? "button button-outline" : undefined} href={contact.linkedin} target="_blank" rel="noopener noreferrer">{buttons ? t.linkedinButton : t.linkedin}<Arrow /></a>
      <a className={buttons ? "button button-outline" : undefined} href={contact.github} target="_blank" rel="noopener noreferrer">{buttons ? t.githubButton : t.github}<Arrow /></a>
    </div>;
  }

  function automationDiagram() {
    return <figure className="automation-diagram" aria-label={t.diagram.label}>
      <div className="diagram-heading"><span>{copy(c => c.projects[2].title)}</span><span>{t.diagramStack}</span></div>
      <ol className="architecture-flow">{t.diagram.steps.map((_, index) => <li key={index}><span>{copy(c => c.diagram.steps[index][0])}</span><strong>{copy(c => c.diagram.steps[index][1])}</strong></li>)}</ol>
      <figcaption><span aria-hidden="true">↺</span>{copy(c => c.diagram.caption)}</figcaption>
    </figure>;
  }

  return <>
    <a className="skip-link" href="#main">{t.skip}</a>
    <header className="site-header" id="top">
      <a className="wordmark" href="#top">{t.name}<span>.</span></a>
      <div className="header-controls">
        <nav aria-label={t.navigation}><a href="#work">{copy(c => c.workLink)}</a><a href="#contact">{copy(c => c.contactLink)}<Arrow /></a></nav>
        <div className="language-switcher" role="group" aria-label={t.language} style={{ visibility: ready ? "visible" : "hidden" }}>
          {(["pt", "en"] as const).map((language, index) => <span key={language}>
            {index > 0 && <span aria-hidden="true" className="language-separator">/</span>}
            <button type="button" lang={language === "pt" ? "pt-BR" : "en"} aria-label={t.languageNames[language]} aria-pressed={locale === language} onClick={() => changeLanguage(language)}>{t.languages[language]}</button>
          </span>)}
        </div>
      </div>
    </header>
    <main id="main">
      <section className="sales-hero" aria-labelledby="hero-title">
        <p className="eyebrow hero-label">{copy(c => c.hero.label)}</p>
        <div className="hero-grid">
          <h1 id="hero-title">{copy(c => <>{c.hero.title} <em>{c.hero.emphasis}</em></>)}</h1>
          <div className="hero-summary">
            <p className="hero-description">{copy(c => c.hero.description)}</p>
            <p className="hero-stack">{copy(c => c.hero.stack)}</p>
            <div className="hero-actions">
              <a className="button button-orange" href={links.whatsapp} target="_blank" rel="noopener noreferrer">{copy(c => c.hero.talk)}<Arrow /></a>
              <a className="text-link" href={links.email}>{copy(c => c.hero.email)}<Arrow /></a>
              <a className="text-link" href="#work">{copy(c => c.hero.work)}<Arrow down /></a>
            </div>
            {socialLinks()}
          </div>
        </div>
      </section>
      <div className="paper">
        <section className="services section-shell" aria-labelledby="services-title">
          <h2 id="services-title">{copy(c => c.servicesTitle)}</h2>
          <div className="services-grid">{t.services.map((_, index) => <div key={index}><h3>{copy(c => c.services[index][0])}</h3><p>{copy(c => c.services[index][1])}</p></div>)}</div>
        </section>
        <section className="work section-shell" id="work" aria-labelledby="work-title">
          <div className="section-heading"><h2 id="work-title">{copy(c => c.workTitle)}<span>.</span></h2><span className="eyebrow">{t.projectRange}</span></div>
          {projects.map((project, index) => <article className={"project project-" + project.id} id={project.id} key={project.id} aria-labelledby={project.id + "-title"}>
            <div className="project-details">
              <div className="project-category"><span>{project.number}</span><span>{copy(c => c.projects[index].category)}</span></div>
              <h3 id={project.id + "-title"}>{copy(c => c.projects[index].title)}</h3>
              {t.projects[index].subtitle && <p className="project-subtitle">{copy(c => c.projects[index].subtitle)}</p>}
              <p className="project-description">{copy(c => c.projects[index].description)}</p>
              <ul className="project-highlights">{t.projects[index].highlights.map((_, item) => <li key={item}>{copy(c => c.projects[index].highlights[item])}</li>)}</ul>
              <p className="project-stack"><span>{t.stackLabel}</span>{t.projects[index].stack}</p>
            </div>
            <div className="project-visual">{"image" in project ? <Image src={project.image!} width={project.width} height={project.height} alt={t.projects[index].alt} sizes="(min-width: 1000px) 55vw, 94vw" /> : automationDiagram()}</div>
          </article>)}
        </section>
        <section className="services additional-work section-shell" aria-labelledby="additional-work-title">
          <h2 id="additional-work-title">{copy(c => c.additionalWork.title)}</h2>
          <div className="services-grid">{t.additionalWork.items.map((_, index) => <div key={index}><h3>{copy(c => c.additionalWork.items[index][0])}</h3><p>{copy(c => c.additionalWork.items[index][1])}</p></div>)}</div>
        </section>
        <section className="approach section-shell" aria-labelledby="approach-title">
          <div><h2 id="approach-title">{copy(c => <>{c.approach.title}<br />{c.approach.secondLine}</>)}</h2><p>{copy(c => c.approach.description)}</p></div>
          <ol className="approach-flow" aria-label={t.approach.label}>{t.approach.steps.map((_, index) => <li key={index}>{copy(c => c.approach.steps[index])}</li>)}</ol>
        </section>
      </div>
      <section className="contact section-shell" id="contact" aria-labelledby="contact-title">
        <h2 id="contact-title">{copy(c => <>{c.contact.title} <em>{c.contact.emphasis}</em></>)}</h2>
        <div className="contact-bottom"><div><p>{copy(c => c.contact.description)}</p><div className="contact-details"><a className="email-link" href={links.email}>{contact.email}</a><a className="email-link" href={links.whatsapp} target="_blank" rel="noopener noreferrer">{contact.phone}</a></div></div>
          <div className="contact-actions">
            <a className="button button-orange" href={links.whatsapp} target="_blank" rel="noopener noreferrer">{copy(c => c.contact.talk)}<Arrow /></a>
            <a className="text-link contact-email" href={links.email}>{copy(c => c.contact.email)}<Arrow /></a>
            {socialLinks(true)}
          </div>
        </div>
      </section>
    </main>
    <footer className="site-footer"><a className="wordmark" href="#top">{t.name}<span>.</span></a><a href="#top">{copy(c => c.back)}<span aria-hidden="true">↑</span></a></footer>
  </>;
}
