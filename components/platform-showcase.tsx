import Link from 'next/link';
import { ArrowUpRight, CalendarDays, CreditCard, MessagesSquare, Smartphone } from 'lucide-react';

export function PlatformShowcase() {
  return <div className="showcase">
    <Link className="showcase-card" href="/events">
      <div className="showcase-copy"><CalendarDays size={19}/><h3>Events</h3><p>Discover workshops, pitch nights, and campus events.</p><ArrowUpRight className="showcase-arrow" size={18}/></div>
      <div className="showcase-art event-art" aria-hidden="true">
        <div className="mock-window"><div className="mock-bar"><CalendarDays size={14}/> Event discovery <span>Example</span></div><div className="mock-row"><span className="mock-date">18</span><div><strong>Portfolio Review</strong><small>Workshop · Online</small></div></div><div className="mock-row"><span className="mock-date">24</span><div><strong>Founders’ Pitch Night</strong><small>Pitch session · Campus</small></div></div></div>
      </div>
    </Link>
    <Link className="showcase-card" href="/synk-card">
      <div className="showcase-copy"><CreditCard size={19}/><h3>Synk Card</h3><p>Explore how student membership unlocks partner offers.</p><ArrowUpRight className="showcase-arrow" size={18}/></div>
      <div className="showcase-art card-art" aria-hidden="true">
        <div className="mock-pass"><div><strong>Synk IN</strong><CreditCard size={22}/></div><span>Student Pass</span><small>Sample credential</small></div>
      </div>
    </Link>
    <Link className="showcase-card" href="/the-loop">
      <div className="showcase-copy"><MessagesSquare size={19}/><h3>The Loop</h3><p>Discuss projects and careers under a handle you choose.</p><ArrowUpRight className="showcase-arrow" size={18}/></div>
      <div className="showcase-art loop-art" aria-hidden="true">
        <div className="mock-window"><div className="mock-bar"><MessagesSquare size={14}/> Projects <span>Sample thread</span></div><div className="mock-row"><span className="mock-avatar">a</span><div><small>@afterclass</small><strong>Anyone building this weekend?</strong></div></div><div className="mock-row mock-reply"><span className="mock-avatar">p</span><div><small>@pixelpilot</small><strong>I’m prototyping a study planner.</strong></div></div></div>
      </div>
    </Link>
    <Link className="showcase-card" href="/mobile">
      <div className="showcase-copy"><Smartphone size={19}/><h3>Mobile app</h3><p>See what’s in development for iOS and Android.</p><ArrowUpRight className="showcase-arrow" size={18}/></div>
      <div className="showcase-art mobile-art" aria-hidden="true">
        <div className="mock-phone"><span className="mock-notch"/><strong>Synk<span>IN</span></strong><small>App concept</small><div><CalendarDays size={15}/> Interviews</div><div><MessagesSquare size={15}/> The Loop</div></div>
      </div>
    </Link>
  </div>;
}
