import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Brand, Chat, ChatProvider, Header } from '../components/chrome';
import './style.css';

export const metadata: Metadata = {
  title: { default: 'Synk IN — The student network', template: '%s | Synk IN' },
  description: 'Find opportunities, meet your people, and make more of student life.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}><body><ChatProvider><a className="skip" href="#main">Skip to content</a><Header />{children}<footer className="footer shell"><Brand/><nav aria-label="Footer"><Link href="/for-companies">For companies</Link><Link href="/synkie">Meet Synkie</Link><a href="https://www.instagram.com/synkin.io/">Instagram</a><a href="https://www.linkedin.com/search/results/all/?keywords=Synk%20IN&heroEntityKey=urn%3Ali%3Aorganization%3A83535481">LinkedIn</a></nav><span>© Synk IN</span></footer><Chat /></ChatProvider></body></html>;
}
