'use client';

import React from 'react';
import posthog from 'posthog-js';
import styles from './styles.module.sass';

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];

// Records a click on a party chat link (Telegram / WhatsApp) as a separate
// PostHog event, so chat joins can be counted per ad source next to ticket clicks.
export default function ChatButton({ title, url, chat }: { title: string; url: string; chat: string }) {
  const handleClick = () => {
    const current = new URLSearchParams(window.location.search);
    posthog.capture(
      'ny_chat_click',
      { chat, ...Object.fromEntries(UTM_KEYS.map((key) => [key, current.get(key)])) },
      { transport: 'sendBeacon' },
    );
  };

  return (
    <a href={url} target="_blank" rel="noreferrer" onClick={handleClick} className={styles.button}>
      {title}
    </a>
  );
}
