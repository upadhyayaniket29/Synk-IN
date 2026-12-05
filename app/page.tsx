import Link from 'next/link';
import { ArrowDown, ArrowRight, ArrowUpRight, CalendarCheck2, ListChecks, ShieldCheck } from 'lucide-react';
import { PlatformShowcase } from '../components/platform-showcase';
import { ScorePreview, WorkspacePreview } from '../components/product-preview';

const hiringSteps = [
  { icon: ListChecks, title: 'Show what you can do', description: 'Build a profile with your skills, assessment evidence, and work samples.' },
  { icon: ShieldCheck, title: 'Get an interview invite', description: 'Verified employers can invite candidates who opt in to discovery.' },
  { icon: CalendarCheck2, title: 'Pick a time that works', description: 'Review the available slots and choose when to meet.' },
];

export default function Home() {
  return <main id="main" className="product-home">
    <section className="product-hero">
      <div className="shell">
        <div className="product-intro">
          <div className="eyebrow"><span/> THE EARLY-CAREER PLATFORM</div>
          <h1>Good things start<br className="hero-break"/> when you <em>Synk IN.</em></h1>
          <p>Show what you can do, get invited to interview, and build a network that grows with your career.</p>
          <div className="hero-actions"><Link className="button product-primary" href="/get-hired">Explore hiring <ArrowRight size={17}/></Link><Link className="button secondary" href="#product-preview">See how it works <ArrowDown size={16}/></Link></div>
        </div>
        <div id="product-preview"><WorkspacePreview/></div>
      </div>
    </section>
    <section className="product-section shell" id="explore">
      <div className="product-section-head"><div><div className="eyebrow">HIRING</div><h2>Let the right opportunities find you.</h2></div><Link className="button secondary" href="/get-hired">Explore hiring <ArrowUpRight size={16}/></Link></div>
      <div className="workflow">{hiringSteps.map(({icon: Icon, title, description}) => <article key={title}><Icon size={20}/><h3>{title}</h3><p>{description}</p></article>)}</div>
    </section>
    <section className="score-section"><div className="shell score-layout">
      <div><div className="eyebrow">SYNK SCORE</div><h2>See why a role fits.</h2><p>Understand how your skills and work samples match the role, and see where you can add stronger evidence.</p><Link className="button secondary" href="/synk-score">Inspect Synk Score <ArrowUpRight size={16}/></Link></div>
      <div className="score-frame"><ScorePreview/></div>
    </div></section>
    <section className="product-section shell">
      <div className="eyebrow">THE PLATFORM</div><h2>Build your network.</h2>
      <PlatformShowcase/>
    </section>
    <section className="product-section shell product-pair">
      <article><div className="eyebrow">FOR COMPANIES</div><h2>Invite talent to you.</h2><p>Discover early-career candidates with skills relevant to your open roles.</p><Link href="/for-companies">Explore company hiring <ArrowUpRight size={16}/></Link></article>
      <article className="synkie-story"><div><div className="eyebrow">MEET SYNKIE</div><h2>Curious since day one.</h2><p>Get to know the character behind your Synk IN guide.</p><Link href="/synkie">Read Synkie’s story <ArrowUpRight size={16}/></Link></div><img src="/synkie.webp" alt="Synkie wearing an orange and black headset" loading="lazy"/></article>
    </section>
  </main>;
}
