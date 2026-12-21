import React from 'react';
import Link from 'next/link';

import Logo from '@/_assets/logo';

import { CONTACT_EMAIL, content, Lang, PATHS } from './content';
import styles from './styles.module.sass';

export default function WhatWeCount({ lang }: { lang: Lang }) {
  const page = content[lang];
  const otherLang: Lang = lang === 'en' ? 'ru' : 'en';

  return (
    <main
      className={styles.page}
      lang={lang}
    >
      <div className={styles.content}>
        <header className={styles.header}>
          <Link href="/" aria-label="IT Connect">
            <Logo
              width={180}
              height={31}
              color="#ffffff"
            />
          </Link>
          <Link
            href={PATHS[otherLang]}
            hrefLang={otherLang}
            className={styles.langLink}
          >
            {page.otherLangLabel}
          </Link>
        </header>

        <h1 className={styles.title}>{page.heading}</h1>
        <p className={styles.updated}>{page.updated}</p>
        <p className={styles.text}>{page.intro}</p>

        {page.sections.map((section) => (
          <section
            key={section.title}
            className={styles.section}
          >
            <h2 className={styles.sectionTitle}>{section.title}</h2>
            {section.paragraphs?.slice(0, 1).map((text) => (
              <p
                key={text}
                className={styles.text}
              >
                {text}
              </p>
            ))}
            {section.items && (
              <ul className={styles.list}>
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {section.paragraphs?.slice(1).map((text) => (
              <p
                key={text}
                className={styles.text}
              >
                {text}
              </p>
            ))}
          </section>
        ))}

        <p className={styles.contact}>
          {page.contactLabel}{' '}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>

        <footer className={styles.footer}>
          <Link href="/">{page.backLabel}</Link>
          <span>{new Date().getFullYear()}, IT Connect</span>
        </footer>
      </div>
    </main>
  );
}
