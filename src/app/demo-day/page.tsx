import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';

import { CHANNEL_URL, facts, mailto, TELEGRAM_URL } from './data';
import { Footer, Photos, TopBar } from './parts';
import styles from './styles.module.sass';

const title = 'Demo Day: show what you built';
const description = 'IT Connect Demo Day in Belgrade: solo makers and vibe coders demo their apps live to a room of IT people. Late March 2027, free entry.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/demo-day' },
  openGraph: { url: '/demo-day', title, description, images: '/opengraph-image' },
};

const appTypes = ['Web apps', 'Mobile apps', 'Telegram bots', 'Browser extensions', 'Dev tools', 'AI agents', 'Side projects', 'Weekend hacks'];

const program = [
  {
    title: 'Stage',
    text: 'Up to 14 makers, 3 minutes each. A live product on the screen, not slides about a future one.',
  },
  {
    title: 'Demo fair',
    text: 'The main part. Every maker gets a table. Guests walk around, try the apps on the spot and tell the makers what they really think.',
  },
  {
    title: 'Experts',
    text: 'A panel of experts walks the fair too, then says what caught their attention and why.',
  },
  {
    title: 'Awards',
    text: 'Several nominations, picked by the experts. And no, nobody is competing for a chocolate medal.',
  },
];

const rules = [
  'A working product with a live link. No mockups, no Figma.',
  'Built by one person or a very small team.',
  'Any kind of app: web, mobile, bot, extension, tool.',
  'Safe content.',
];

const leftovers = [
  { title: 'Showcase page', text: 'Every app from the evening on one page, with links.' },
  { title: 'Makers chat', text: 'The participants stay in touch after the evening.' },
  { title: 'Clips', text: 'Short videos of the pitches, with the makers’ consent.' },
  { title: 'Photos', text: 'From the stage and the fair.' },
];

const expertProfiles = [
  'Founder of a successful startup',
  'C-level at a tech company',
  'Well-known specialist in their field',
  'A media face of the IT scene',
];

export default function DemoDayPage() {
  return (
    <main className={styles.page}>
      <TopBar>
        <span className={styles.topNote}>Belgrade · Spring 2027</span>
      </TopBar>

      <section className={styles.hero}>
        <p className={styles.kicker}>IT Connect presents</p>
        <h1 className={styles.heroTitle}>
          Demo<br/>Day<span className={styles.dot}>.</span>
        </h1>
        <p className={styles.lead}>
          One evening when people who build apps on their own get a stage, a table and a room full of IT people.
          The room tries the apps and says what it thinks.
        </p>
        <dl className={styles.facts}>
          {facts.map((fact) => (
            <div key={fact.label} className={styles.fact}>
              <dt>{fact.label}</dt>
              <dd>
                <strong>{fact.value}</strong>
                <span>{fact.note}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <div className={styles.ticker} aria-hidden="true">
        <div className={styles.tickerTrack}>
          {/* rendered twice so the -50% loop is seamless */}
          {appTypes.map((type) => <span key={type}>{type}</span>)}
          {appTypes.map((type) => <span key={`${type}-copy`}>{type}</span>)}
        </div>
      </div>

      <section className={styles.split}>
        <h2 className={styles.sectionTitle}>Not a pitch to investors</h2>
        <div className={styles.prose}>
          <p>
            Demo Day is for solo makers, indie hackers and vibe coders. You built something that works.
            Maybe at night, maybe over a few weekends, maybe with an AI doing half the typing. Now show it to people.
          </p>
          <p>
            Nobody here asks for your burn rate. The hero of the evening is the maker, and the point is simple:
            real people use your product in front of you and give you honest feedback.
          </p>
        </div>
      </section>

      <section className={styles.stage}>
        <div className={styles.stageHead}>
          <h2 className={styles.sectionTitle}>How the evening goes</h2>
          <div className={styles.clock}>
            <span className={styles.clockValue}>3:00</span>
            <span className={styles.clockNote}>on stage per maker.<br/>About five hours in total.</span>
          </div>
        </div>
        <ol className={styles.program}>
          {program.map((step, i) => (
            <li key={step.title}>
              <span className={styles.stepNum}>0{i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.split}>
        <h2 className={styles.sectionTitle}>Who can show</h2>
        <div>
          <ul className={styles.checklist}>
            {rules.map((rule) => <li key={rule}>{rule}</li>)}
          </ul>
          <p className={styles.notice}>
            Applications open once the date is set. Follow{' '}
            <a href={CHANNEL_URL} target="_blank" rel="noreferrer">our Telegram channel</a>{' '}
            so you don’t miss it.
          </p>
        </div>
      </section>

      <Photos/>

      <section className={styles.block}>
        <h2 className={styles.sectionTitle}>Experts</h2>
        <p className={styles.blockLead}>We are putting the panel together now. An expert could be:</p>
        <div className={styles.experts}>
          {expertProfiles.map((profile) => (
            <div key={profile} className={styles.expertSlot}>
              <span className={styles.slotTba}>TBA</span>
              <p>{profile}</p>
            </div>
          ))}
        </div>
        <div className={styles.ctaRow}>
          <span>Is that you, or someone you know?</span>
          <a className={styles.button} href={mailto('Demo Day: expert')}>Email us</a>
          <a className={styles.buttonGhost} href={TELEGRAM_URL} target="_blank" rel="noreferrer">Telegram @Degster_oz</a>
        </div>
      </section>

      <section className={styles.block}>
        <h2 className={styles.sectionTitle}>What stays after the evening</h2>
        <div className={styles.grid4}>
          {leftovers.map((item) => (
            <div key={item.title} className={styles.cell}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.finale}>
        <p className={styles.kicker}>Free for everyone. That’s our position.</p>
        <h2 className={styles.finaleTitle}>Want your brand in this room?</h2>
        <Link className={styles.buttonLight} href="/sponsorship/demo-day">Become a sponsor →</Link>
      </section>

      <Footer/>
    </main>
  );
}
