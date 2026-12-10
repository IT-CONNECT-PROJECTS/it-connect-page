import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

import Logo from '@/_assets/logo';

import { PHOTO_URL, PHOTOS, stats } from './data';
import styles from './styles.module.sass';

export function TopBar({ children }: { children: React.ReactNode }) {
  return (
    <header className={styles.topBar}>
      <Link href="/" aria-label="IT Connect home" className={styles.logo}>
        <Logo width={160} height={28} color="#141414"/>
      </Link>
      {children}
    </header>
  );
}

export function Footer() {
  return (
    <footer className={styles.footer}>
      <span>© IT Connect Belgrade</span>
      <Link href="/">itconnect.community</Link>
    </footer>
  );
}

export function Photos() {
  return (
    <section className={styles.photos}>
      {PHOTOS.map((photo) => (
        <div key={photo} className={styles.photo}>
          <Image src={PHOTO_URL + photo} alt="IT Connect meetup" fill sizes="(max-width: 900px) 50vw, 25vw"/>
        </div>
      ))}
    </section>
  );
}

export function Stats() {
  return (
    <section className={styles.stage}>
      <ol className={styles.program}>
        {stats.map((stat) => (
          <li key={stat.label}>
            <span className={styles.clockValue}>{stat.value}</span>
            <p>{stat.label}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
