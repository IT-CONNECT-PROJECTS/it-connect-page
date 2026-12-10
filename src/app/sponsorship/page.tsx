import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';

import { mailto } from '@/app/demo-day/data';
import { Footer, Photos, Stats, TopBar } from '@/app/demo-day/parts';
import styles from '@/app/demo-day/styles.module.sass';

const title = 'Sponsorship & partnerships';
const description = 'Make events together with IT Connect, the IT community of Belgrade: sponsorship, joint meetups, speakers, podcasts and posts in our channels.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/sponsorship' },
  openGraph: { url: '/sponsorship', title, description, images: '/opengraph-image' },
};

const sponsorMail = mailto('Partnership with IT Connect');

const formats = [
  'Meetups', 'Workshops', 'Networking nights', 'Debates', 'IT battles', 'Lunches',
  'Connect Fridays', 'Parties', 'Podcasts', 'Conferences',
];

const steps = [
  {
    title: 'We bring the community',
    text: '7000+ IT people, the formats, the hosts, the promotion and years of running events in Belgrade.',
  },
  {
    title: 'You bring what you have',
    text: 'Support, a venue, your expertise, your speakers, your product. Whatever fits.',
  },
  {
    title: 'We make it together',
    text: 'One event or a whole season. The community gets a great evening, you get to be part of it.',
  },
];

const benefits = [
  { title: 'A speaker slot', text: 'Someone from your team gives a talk at a joint event.' },
  { title: 'Your brand on stage', text: 'Logo on screens and materials, a thank-you from the host.' },
  { title: 'Posts in our channels', text: 'Announcements and a dedicated post about you to 7000+ members.' },
  { title: 'Experts & judges', text: 'Your people on the panel at debates, battles and pitch nights.' },
  { title: 'Content', text: 'A podcast episode with your guest, photos and clips from the event.' },
  { title: 'The audience', text: 'Developers, designers, PMs and founders. For hiring or for your product.' },
];

const fits = [
  { title: 'Tech companies', text: 'Hiring, employer brand, a stage for your engineers.' },
  {
    title: 'Banks & fintech',
    text: 'Meet thousands of IT professionals who moved to Serbia and need a bank, a card and a mortgage.',
  },
  { title: 'Products & services', text: 'Get your product in front of people who build things every day.' },
  { title: 'Venues', text: 'We bring a full room of IT people to your space.' },
];

const partners = [
  'Semrush', 'Foursquare', 'Yandex', 'Startit', 'Heap Space', 'Mercury', 'PM Club', 'Blize',
  'Hub Terazije', 'Omnipet', 'HAOS Community Space', 'CDT Hub',
];

const forms = ['Money', 'Venue', 'Food & drinks', 'Prizes', 'Your product or credits', 'Your people'];

const together = [
  { title: 'Joint meetups', text: 'Your topic and your experts, our audience and our format.' },
  { title: 'Workshops', text: 'Hands-on sessions where your team teaches what it does best.' },
  { title: 'Debates & battles', text: 'Your people on stage or on the panel, in a format the community loves.' },
  { title: 'Podcasts & video', text: 'We record podcasts with guests and can make an episode together.' },
  { title: 'Speakers', text: 'We know a lot of people in the Belgrade IT scene and help find the right ones.' },
  { title: 'Big formats', text: 'We started and ran TEDx Savski Venac. Bigger projects are on the table too.' },
];

export default function SponsorshipPage() {
  return (
    <main className={styles.page}>
      <TopBar>
        <Link href="/" className={styles.topNote}>← itconnect.community</Link>
      </TopBar>

      <section className={styles.hero}>
        <p className={styles.kicker}>Sponsorship & partnerships</p>
        <h1 className={styles.heroTitleSmall}>
          Let’s make events together<span className={styles.dot}>.</span>
        </h1>
        <p className={styles.lead}>
          IT Connect is the IT community of Belgrade. We run dozens of events a year
          and look for sponsors and partners to make them with. We are flexible about how.
        </p>
        <div className={styles.ctaRow}>
          <a className={styles.button} href={sponsorMail}>Become a partner</a>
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
        <h2 className={styles.sectionTitle}>How it works</h2>
        <div className={styles.grid3}>
          {steps.map((step, i) => (
            <div key={step.title} className={styles.cell}>
              <span className={styles.tag}>0{i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.block}>
        <h2 className={styles.sectionTitle}>What we can do together</h2>
        <div className={styles.grid3}>
          {together.map((item) => (
            <div key={item.title} className={styles.cell}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <Photos/>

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

      <section className={styles.block}>
        <h2 className={styles.sectionTitle}>A good fit for</h2>
        <div className={styles.grid4}>
          {fits.map((item) => (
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
            Tell us what you can bring and what you want from it.
          </p>
          <ul className={styles.checklist}>
            {forms.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
      </section>

      <section className={styles.finale}>
        <p className={styles.kicker}>One email is enough</p>
        <h2 className={styles.finaleTitle}>Let’s make the next one together.</h2>
        <div className={styles.ctaRow}>
          <a className={styles.buttonLight} href={sponsorMail}>Write to us →</a>
        </div>
      </section>

      <Footer/>
    </main>
  );
}
