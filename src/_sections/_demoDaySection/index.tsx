import React from 'react';
import Link from 'next/link';

import styles from './styles.module.sass';

export default function DemoDaySection() {
  return (
    <section className={styles.section}>
      <div>
        <p className={styles.kicker}>Coming in spring 2027</p>
        <h2 className={styles.title}>Demo Day<span className={styles.dot}>.</span></h2>
        <p className={styles.text}>
          Solo makers and vibe coders demo their live apps to a room of IT people.
          3 minutes on stage, a table at the fair.
        </p>
      </div>
      <Link href="/demo-day" className={styles.button}>Learn more →</Link>
    </section>
  );
}
