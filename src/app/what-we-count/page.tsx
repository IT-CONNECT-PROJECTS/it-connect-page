import React from 'react';
import type { Metadata } from 'next';

import { content, PATHS } from './content';
import WhatWeCount from './WhatWeCount';

const { title, description } = content.en;

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: PATHS.en,
    languages: { en: PATHS.en, ru: PATHS.ru },
  },
  openGraph: { url: PATHS.en, title, description },
};

export default function WhatWeCountPage() {
  return <WhatWeCount lang="en" />;
}
