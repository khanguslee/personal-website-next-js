import LinkIcon from '@/components/LinkIcon';
import type { Metadata } from 'next';
import Link from 'next/link';

import { FaLinkedin, FaGithub, FaInstagram } from 'react-icons/fa';

import { SITE_URL } from '@/lib/site';

const LINKEDIN_URL = 'https://www.linkedin.com/in/kuanhoulee/';
const GITHUB_URL = 'https://github.com/khanguslee';
const INSTAGRAM_URL = 'https://www.instagram.com/khanguslee';

// Tells search engines that this site and these profiles are the same person.
const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Angus Lee',
  alternateName: 'khanguslee',
  url: SITE_URL,
  jobTitle: 'Software Engineer',
  worksFor: { '@type': 'Organization', name: 'MongoDB' },
  sameAs: [LINKEDIN_URL, GITHUB_URL, INSTAGRAM_URL],
};

export const metadata: Metadata = {
  title: 'Angus Lee - Software Engineer | khanguslee.dev',
  description:
    "Angus Lee is an experienced software engineer dedicated to developing innovative solutions that positively impact people's lives. With a passion for problem-solving, he leverages his expertise in programming to create effective and efficient software that addresses real-world challenges. Visit his website to learn more about his skills and experience.",
  alternates: { canonical: '/' },
};

export default function Home() {
  return (
    <div className={'w-screen h-screen flex flex-col justify-center gap-y-8'}>
      <script
        type="application/ld+json"
        // Escape "<" so no value can ever close the script tag.
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <h1
        className={
          'text-dracula-pink text-center md:text-8xl sm:text-6xl text-4xl font-medium'
        }
      >
        khanguslee
      </h1>

      <div className={'text-center'}>
        <p className="text-dracula-green text-sm">
          Software Engineer @{' '}
          <Link
            href="https://www.mongodb.com/products/charts"
            target="_blank"
            className="underline hover:text-dracula-green-900 duration-500"
          >
            MongoDB Atlas Charts
          </Link>
        </p>

        <div className="text-4xl mt-2 flex flex-row justify-center space-x-8">
          <LinkIcon
            link={LINKEDIN_URL}
            Icon={FaLinkedin}
            label="Angus Lee on LinkedIn"
          />

          <LinkIcon
            link={GITHUB_URL}
            Icon={FaGithub}
            label="Angus Lee on GitHub"
          />

          <LinkIcon
            link={INSTAGRAM_URL}
            Icon={FaInstagram}
            label="Angus Lee on Instagram"
          />
        </div>
      </div>
    </div>
  );
}
