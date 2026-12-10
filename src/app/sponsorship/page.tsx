import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';

import { mailto } from '@/app/demo-day/data';
import { Footer, Photos, Stats, TopBar } from '@/app/demo-day/parts';
import styles from '@/app/demo-day/styles.module.sass';

const title = 'Partner with IT Connect';
const description = 'Sponsorship and partnerships with IT Connect, the IT community of Belgrade: turnkey meetups, joint events, podcasts and content, speakers, ads in our channels.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/sponsorship' },
  openGraph: { url: '/sponsorship', title, description, images: '/opengraph-image' },
};

const partnerMail = mailto('Partnership with IT Connect');

const formats = [
  'Meetups', 'Workshops', 'Networking nights', 'Debates', 'IT battles', 'Lunches',
  'Connect Fridays', 'Parties', 'Podcasts', 'Conferences',
];

const offers = [
  {
    tag: 'Events',
    title: 'Turnkey meetups',
    text: 'You bring the topic, we handle the rest: speakers, venue, promotion, audience, hosting, photos.',
  },
  {
    tag: 'Events',
    title: 'Joint events',
    text: 'Co-host a meetup, a workshop or a party with us, under both brands.',
  },
  {
    tag: 'Events',
    title: 'Big formats',
    text: 'We started and ran TEDx Savski Venac. Conference-scale is something we can do.',
  },
  {
    tag: 'Production',
    title: 'Podcasts & video',
    text: 'We record podcasts with guests and can make one with you or about you. Photos and clips too.',
  },
  {
    tag: 'People',
    title: 'Speakers & experts',
    text: 'Your team on our stage as speakers, judges or experts. Or we find speakers for your event.',
  },
  {
    tag: 'Reach',
    title: 'Ads in our channels',
    text: 'Posts and mentions across IT Connect channels and at our events, online and offline.',
  },
];

const audiences = [
  {
    title: 'Tech companies',
    text: 'Hiring, employer brand, a stage for your engineers.',
  },
  {
    title: 'Banks & fintech',
    text: 'Meet thousands of IT professionals who moved to Serbia and need a bank, a card and a mortgage.',
  },
  {
    title: 'Products & services',
    text: 'Get your product in front of people who build things every day.',
  },
  {
    title: 'Venues',
    text: 'We bring a full room of IT people to your space, on a regular basis.',
  },
];

const partners = [
  'Foursquare', 'Yandex', 'Startit', 'Heap Space', 'Mercury', 'PM Club', 'Blize',
  'Hub Terazije', 'Omnipet', 'HAOS Community Space', 'CDT Hub',
];

const forms = ['Money', 'Venue', 'Food & drinks', 'Prizes', 'Your product or credits', 'Your people', 'A joint project'];

export default function SponsorshipPage() {
  return (
    <main className={styles.page}>
      <TopBar>
        <Link href="/" className={styles.topNote}>← itconnect.community</Link>
      </TopBar>

      <section className={styles.hero}>
        <p className={styles.kicker}>Sponsorship & partnerships</p>
        <h1 className={styles.heroTitleSmall}>
          We make events. Let’s make yours<span className={styles.dot}>.</span>
        </h1>
        <p className={styles.lead}>
          IT Connect is the IT community of Belgrade. We run dozens of events a year in all kinds of formats,
          and we are flexible about how we work with partners. Tell us what you need, and we’ll figure out the rest.
        </p>
        <div className={styles.ctaRow}>
          <a className={styles.button} href={partnerMail}>Email us</a>
        </div>
      </section>

      <div className={styles.ticker} aria-hidden="true">
        <div className={styles.tickerTrack}>
          {/* rendered twice so the -50% loop is seamless */}
          {formats.map((format) => <span key={format}>{format}</span>)}
          {formats.map((format) => <span key={`${format}-copy`}>{format}</span>)}
        </div>
      </div>

      <Stats/>

      <section className={styles.block}>
        <h2 className={styles.sectionTitle}>What we can do for you</h2>
        <div className={styles.grid3}>
          {offers.map((item) => (
            <div key={item.title} className={styles.cell}>
              <span className={styles.tag}>{item.tag}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <Photos/>

      <section className={styles.block}>
        <h2 className={styles.sectionTitle}>Who we work with</h2>
        <div className={styles.grid4}>
          {audiences.map((item) => (
            <div key={item.title} className={styles.cell}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.split}>
        <h2 className={styles.sectionTitle}>Already with us</h2>
        <p className={styles.partners}>
          {partners.map((name) => <span key={name}>{name}</span>)}
        </p>
      </section>

      <section className={styles.split}>
        <h2 className={styles.sectionTitle}>No fixed packages</h2>
        <div>
          <p className={styles.prose}>
            Every partnership is different, so we don’t sell templates.
            Bring what you have, and we’ll build the format around your goal.
          </p>
          <ul className={styles.checklist}>
            {forms.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </section>

      <section className={styles.finale}>
        <p className={styles.kicker}>One email is enough</p>
        <h2 className={styles.finaleTitle}>Tell us what you need.</h2>
        <div className={styles.ctaRow}>
          <a className={styles.buttonLight} href={partnerMail}>Write to us →</a>
        </div>
      </section>

      <Footer/>
    </main>
  );
}
