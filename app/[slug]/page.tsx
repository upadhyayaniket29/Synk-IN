import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { features } from '../content';
import { InterviewPreview, ScorePreview } from '../../components/product-preview';
import { FeatureIcon } from '../../components/icons';

const pages = [
  ...features,
  { slug: 'for-companies', title: 'For companies', tagline: 'Invite talent to you.', body: 'Publish a role, review opted-in candidates, and invite people to interview. Synk IN’s planned hiring workflow gives recruiters a role-specific view of relevant evidence and lets candidates pick from available interview slots.' },
  { slug: 'synkie', title: 'Meet Synkie', tagline: 'Curious since day one.', body: 'On their very first day, Synkie heard a question that would stick with them: Where do I begin? One student wanted a first interview. Another wanted people to build with. A third had an event to fill. Synkie put on their headset and listened. Every new question made their world a little bigger. That’s how Synkie found their favorite thing to do: help students find the people and opportunities they were looking for.' },
];

export function generateStaticParams() {
  return pages.map(({slug}) => ({slug}));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return { title: pages.find(page => page.slug === slug)?.title };
}

export default async function Destination({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = pages.find(item => item.slug === slug);
  if (!page) notFound();

  return <main id="main">
    <section className="destination shell">
      <Link className="back" href="/#explore"><ArrowLeft size={16}/> Explore Synk IN</Link>
      <div className="destination-grid">
        <div><div className="eyebrow"><span/> {page.title.toUpperCase()}</div><h1>{page.tagline}</h1><p>{page.body}</p>
        <Link className="button product-primary" href={slug === 'get-hired' ? '/synk-score' : '/#product-preview'}>{slug === 'get-hired' ? 'Explore Synk Score' : 'Try the platform demo'} <ArrowUpRight size={17}/></Link></div>
        {slug === 'get-hired' && <div className="score-frame"><InterviewPreview/></div>}
        {slug === 'synk-score' && <div className="score-frame"><ScorePreview/></div>}
        {'sample' in page && slug !== 'get-hired' && slug !== 'synk-score' && <article className="feature-card destination-card"><div className="feature-icon"><FeatureIcon name={page.icon}/></div><h2>{page.title}</h2><div className="sample"><small>{slug === 'mobile' ? 'STATUS' : 'SAMPLE · ' + page.sample.toUpperCase()}</small><strong>{page.detail}</strong><span>{page.note}</span></div>{slug === 'events' && <p>No upcoming events are published.</p>}</article>}
        {slug === 'synkie' && <img className="story-art" src="/synkie.webp" alt="Synkie, an orange character with a headset"/>}
      </div>
    </section>
  </main>;
}
