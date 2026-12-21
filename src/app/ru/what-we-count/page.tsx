import React from 'react';
import type { Metadata } from 'next';

import { content, PATHS } from '@/app/what-we-count/content';
import WhatWeCount from '@/app/what-we-count/WhatWeCount';

const { title, description } = content.ru;

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: PATHS.ru,
    languages: { en: PATHS.en, ru: PATHS.ru },
  },
  openGraph: { url: PATHS.ru, title, description, locale: 'ru_RU' },
};

export default function WhatWeCountPageRu() {
  return <WhatWeCount lang="ru" />;
}
