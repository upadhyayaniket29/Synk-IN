'use client';

import Link from 'next/link';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { createContext, useContext, useRef, useState } from 'react';
import { features } from '../app/content';
import { FeatureIcon } from './icons';

const ChatContext = createContext({
  open: false,
  show: (_trigger: HTMLElement) => {},
  close: () => {},
});

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const returnFocus = useRef<HTMLElement>(null);

  function show(trigger: HTMLElement) {
    returnFocus.current = trigger;
    setOpen(true);
    document.getElementById('chat-close')?.focus();
  }

  function close() {
    setOpen(false);
    const trigger = returnFocus.current;
    if (trigger?.getClientRects().length) trigger.focus();
    else document.getElementById('chat-launcher')?.focus();
  }

  return <ChatContext.Provider value={{ open, show, close }}>{children}</ChatContext.Provider>;
}

export function Brand() {
  return <Link className="brand" href="/" aria-label="Synk IN home"><span className="brand-mark"><img src="/synkie.webp" alt="" /></span><span>synk<span className="brand-in">IN</span></span></Link>;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const platform = useRef<HTMLDetailsElement>(null);
  const mobileToggle = useRef<HTMLButtonElement>(null);
  const { open: chatOpen, show } = useContext(ChatContext);

  function closeNavigation() {
    if (platform.current) platform.current.open = false;
    setOpen(false);
  }

  return <header className="topbar" onBlur={event => {
    if (!event.currentTarget.contains(event.relatedTarget)) closeNavigation();
  }} onKeyDown={event => {
    if (event.key !== 'Escape') return;
    if (platform.current?.open) {
      platform.current.open = false;
      platform.current.querySelector('summary')?.focus();
    } else if (open) {
      setOpen(false);
      mobileToggle.current?.focus();
    }
  }}>
    <Link className="nav-brand" href="/" aria-label="Synk IN home" onClick={closeNavigation}>Synk IN</Link>
    <button ref={mobileToggle} className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="main-nav" onClick={() => open ? closeNavigation() : setOpen(true)}>{open ? <X size={21}/> : <Menu size={21}/>}</button>
    <nav id="main-nav" className={open ? 'nav open' : 'nav'} aria-label="Main navigation">
      <details className="platform" ref={platform}>
        <summary>Platform <ChevronDown size={15}/></summary>
        <div className="platform-links">
          {features.slice(0, 4).map(feature => <Link onClick={closeNavigation} key={feature.slug} href={'/' + feature.slug}><FeatureIcon name={feature.icon} size={17}/>{feature.title}<ArrowUpRight size={13}/></Link>)}
        </div>
      </details>
      <Link href="/for-companies" onClick={closeNavigation}>For companies</Link>
      <button aria-expanded={chatOpen} aria-controls={chatOpen ? 'synkie-chat' : undefined} onClick={event => {
        show(event.currentTarget);
        closeNavigation();
      }}>Support</button>
    </nav>
    <Link className="nav-cta" href="/#product-preview" onClick={closeNavigation}>Try the demo</Link>
  </header>;
}

const answers = [
  { question: 'What is Synk IN?', answer: 'Synk IN brings together career opportunities, events, student benefits, and verified student discussions.', href: '/#explore', label: 'Explore Synk IN' },
  { question: 'When is the next event?', answer: 'There are no upcoming events published yet.', href: '/events', label: 'Visit Events' },
  { question: 'How does hiring work?', answer: 'Students can opt in to discovery. Verified employers can then send interview invites based on relevant skills and work samples.', href: '/get-hired', label: 'Explore Get hired' },
  { question: 'Contact support', answer: 'Human support is currently unavailable. I can answer the questions below about Synk IN.' },
];

export function Chat() {
  const { open, show, close } = useContext(ChatContext);
  const reduceMotion = useReducedMotion();
  const [selected, setSelected] = useState<number | null>(null);
  const answer = selected === null ? undefined : answers[selected];

  return <aside className="chat" aria-label="Synkie assistant" onKeyDown={event => { if (event.key === 'Escape' && open) close(); }}>
    {open && <motion.section initial={reduceMotion ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.18 }} className="chat-panel" id="synkie-chat" aria-label="Chat with Synkie">
      <header><img src="/synkie.webp" alt="" /><div><strong>Ask Synkie</strong><small>Synk IN FAQ assistant</small></div><button id="chat-close" autoFocus aria-label="Close chat" onClick={close}><X size={19}/></button></header>
      <div className="chat-answer" aria-live="polite">
        {answer ? <><strong>{answer.question}</strong><p>{answer.answer}</p>{answer.href && <Link href={answer.href} onClick={close}>{answer.label} <ArrowUpRight size={13}/></Link>}</> : 'Hey, I’m Synkie! What are you curious about?'}
      </div>
      <div className="chat-actions">{answers.map(({ question }, index) => <button key={question} aria-pressed={selected === index} onClick={() => setSelected(index)}>{question}</button>)}</div>
    </motion.section>}
    <button className="chat-launcher" id="chat-launcher" aria-expanded={open} aria-controls={open ? 'synkie-chat' : undefined} aria-label={open ? 'Close Ask Synkie' : 'Ask Synkie'} onClick={event => open ? close() : show(event.currentTarget)}><img src="/synkie.webp" alt="" /><span>Ask Synkie</span></button>
  </aside>;
}
