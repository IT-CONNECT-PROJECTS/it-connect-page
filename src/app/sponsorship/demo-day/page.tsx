import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';

import { facts, mailto, TELEGRAM_URL } from '@/app/demo-day/data';
import { Footer, Photos, Stats, TopBar } from '@/app/demo-day/parts';
import styles from '@/app/demo-day/styles.module.sass';

const title = 'Sponsor Demo Day';
const description = 'Partner with IT Connect Demo Day in Belgrade: put your brand in front of makers who ship real products and the IT crowd that tries them.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/sponsorship/demo-day' },
  openGraph: { url: '/sponsorship/demo-day', title, description, images: '/opengraph-image' },
};

const sponsorMail = mailto('Demo Day sponsorship');

const audience = [
  {
    tag: 'On stage',
    title: 'Makers',
    text: 'Solo developers, indie hackers and vibe coders with live products. People who design, build, deploy and sell on their own, and choose their own tools.',
  },
  {
    tag: 'In the room',
    title: 'IT crowd',
    text: 'Developers, designers, product managers and founders from the IT Connect community. They try every app with their own hands.',
  },
  {
    tag: 'On the panel',
    title: 'Experts',
    text: 'Startup founders, C-level people and well-known specialists who pick the winners.',
  },
];

const fits = [
  {
    title: 'Cloud & hosting',
    text: 'Every maker on stage has to deploy somewhere. Give them credits and they deploy on you, in front of everyone.',
  },
  {
    title: 'AI & dev tools',
    text: 'This audience builds with AI tools every day. Show yours to people who will actually use it tomorrow.',
  },
  {
    title: 'Companies that hire',
    text: 'Meet people who took a product from idea to production alone. That is hard to find on a CV.',
  },
  {
    title: 'Payments, domains, SaaS',
    text: 'Makers need the boring parts too. Be the service they set up next week.',
  },
  {
    title: 'Local business',
    text: 'Food, drinks, coworking, anything. A room of IT people who will remember who fed them.',
  },
  {
    title: 'Something else?',
    text: 'If you want to support the community, we’ll find a fit. Seriously, just write to us.',
  },
];

const benefits = [
  { title: 'Logo', text: 'On the event page, on the screens and in the materials.' },
  { title: 'Shout-out', text: 'From the stage, in front of the whole room.' },
  { title: 'A post', text: 'A dedicated post about you in IT Connect channels.' },
  { title: 'Video', text: 'A mention in the event video, if we shoot one together.' },
  { title: 'A seat on the panel', text: 'Join the experts and judge the makers. Shark Tank, community edition.' },
  { title: 'Your prize', text: 'Give credits, licences or merch to the winners, with your name on them.' },
];

const support = ['Food & drinks', 'Prizes for winners', 'Venue', 'Credits & services for makers'];

export default function DemoDaySponsorshipPage() {
  return (
    <main className={styles.page}>
      <TopBar>
        <Link href="/demo-day" className={styles.topNote}>← About Demo Day</Link>
      </TopBar>

      <section className={styles.hero}>
        <p className={styles.kicker}>Sponsorship · Demo Day by IT Connect</p>
        <h1 className={styles.heroTitleSmall}>
          Back the people who ship<span className={styles.dot}>.</span>
        </h1>
        <p className={styles.lead}>
          Demo Day is an evening where solo makers demo their live apps to a room of IT people.
          Free for everyone, built by the community. We are looking for partners who want to be part of it.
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
        <div className={styles.ctaRow}>
          <a className={styles.button} href={sponsorMail}>Become a sponsor</a>
          <a className={styles.buttonGhost} href={TELEGRAM_URL} target="_blank" rel="noreferrer">Telegram @Degster_oz</a>
        </div>
      </section>

      <section className={styles.split}>
        <h2 className={styles.sectionTitle}>Who we are</h2>
        <div className={styles.prose}>
          <p>
            IT Connect is the IT community of Belgrade. Meetups, conferences, workshops, parties and weekly
            Connect Fridays. We have run joint events with Foursquare, Microsoft, Heap Space and StartIt.
          </p>
        </div>
      </section>

      <Stats/>

      <section className={styles.split}>
        <h2 className={styles.sectionTitle}>Why we do it</h2>
        <div className={styles.prose}>
          <p>
            Building an app alone has never been easier. Getting real people to try it is still hard.
            Solo makers rarely get a stage: no marketing team, no launch budget, no room full of people
            who will tell them the truth.
          </p>
          <p>
            Demo Day gives them that room for one evening. Makers get feedback and an audience,
            guests see what their neighbours are building, and the community gets a bit stronger.
          </p>
        </div>
      </section>

      <section className={styles.block}>
        <h2 className={styles.sectionTitle}>Who’s in the room</h2>
        <div className={styles.grid3}>
          {audience.map((item) => (
            <div key={item.title} className={styles.cell}>
              <span className={styles.tag}>{item.tag}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.block}>
        <h2 className={styles.sectionTitle}>Why it makes sense for you</h2>
        <div className={styles.grid3}>
          {fits.map((item) => (
            <div key={item.title} className={styles.cell}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.block}>
        <h2 className={styles.sectionTitle}>What you get</h2>
        <div className={styles.grid3}>
          {benefits.map((item) => (
            <div key={item.title} className={styles.cell}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.split}>
        <h2 className={styles.sectionTitle}>No fixed packages</h2>
        <div>
          <p className={styles.prose}>
            Tell us what you want to bring and we’ll build the partnership around it. Any amount, any form.
          </p>
          <ul className={styles.checklist}>
            {support.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </section>

      <Photos/>

      <section className={styles.finale}>
        <p className={styles.kicker}>One email is enough</p>
        <h2 className={styles.finaleTitle}>Let’s make Demo Day happen together.</h2>
        <div className={styles.ctaRow}>
          <a className={styles.buttonLight} href={sponsorMail}>Write to us →</a>
          <a className={styles.buttonOnDark} href={TELEGRAM_URL} target="_blank" rel="noreferrer">or Telegram @Degster_oz</a>
        </div>
      </section>

      <Footer/>
    </main>
  );
}
