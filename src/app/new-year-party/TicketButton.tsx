'use client';

import React from 'react';
import posthog from 'posthog-js';
import styles from './styles.module.sass';

const TICKET_URL = 'https://itconnect.tic.rs/en/newyear';
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];

// Passes the landing page UTM tags on to the ticket shop and records the click
// as a separate PostHog event, so we can count ticket clicks per ad source.
export default function TicketButton({ placement }: { placement: string }) {
  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const current = new URLSearchParams(window.location.search);
    const target = new URL(TICKET_URL);
    UTM_KEYS.forEach((key) => {
      const value = current.get(key);
      if (value) target.searchParams.set(key, value);
    });
    event.currentTarget.href = target.toString();

    posthog.capture(
      'ny_ticket_click',
      { placement, ...Object.fromEntries(UTM_KEYS.map((key) => [key, current.get(key)])) },
      { transport: 'sendBeacon' },
    );
  };

  return (
    <a href={TICKET_URL} onClick={handleClick} className={`${styles.button} ${styles.button_primary}`}>
      Buy a ticket
    </a>
  );
}
