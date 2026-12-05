'use client';

import { useId, useState } from 'react';
import { ArrowRight, BriefcaseBusiness, CalendarDays, Check, ChevronRight, CircleHelp, Clock3, PanelsTopLeft, ScanLine, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

const slots = ['Tuesday, 4:30 PM', 'Thursday, 6:00 PM'];

export function InterviewPreview() {
  const [slot, setSlot] = useState(0);
  const [confirmed, setConfirmed] = useState(false);
  const id = useId();

  return <div className="preview-content">
    <div className="preview-title"><div><span className="preview-icon"><BriefcaseBusiness size={19}/></span><h3>Full-Stack Product Intern</h3><p>Sample employer <span>·</span> Remote</p></div><div className="match"><strong>88<span>/100</span></strong><small>SYNK SCORE</small></div></div>
    <fieldset className="slot-picker" disabled={confirmed}>
      <legend><CalendarDays size={15}/> Select an interview slot <small>IST</small></legend>
      <div className="slot-options">{slots.map((time, index) => <label key={time}><input type="radio" name={id} checked={slot === index} onChange={() => setSlot(index)}/><Clock3 size={14}/>{time}</label>)}</div>
    </fieldset>
    <div className="preview-actions">
      <button type="button" onClick={() => setConfirmed(!confirmed)}>{confirmed ? 'Reset preview' : 'Confirm sample slot'} {confirmed ? <Check size={15}/> : <ArrowRight size={15}/>}</button>
      <span role="status">{confirmed ? `${slots[slot]} selected for this preview.` : 'Preview only. No booking is sent.'}</span>
    </div>
  </div>;
}

export function ScorePreview() {
  return <div className="preview-content">
    <div className="preview-title"><div><span className="preview-icon"><ScanLine size={19}/></span><h3>Role match breakdown</h3><p>Full-Stack Product Intern <span>·</span> Sample rubric</p></div><div className="match"><strong>88<span>/100</span></strong><small>SYNK SCORE</small></div></div>
    <div className="score-metrics">
      {[{ label: 'Frontend & UI engineering', value: 36, max: 40, evidence: 'Next.js project and responsive layout' }, { label: 'API & data modeling', value: 32, max: 35, evidence: 'Structured practice and REST validation' }, { label: 'Automated testing', value: 20, max: 25, evidence: 'Add an integration test sample to strengthen your evidence.' }].map(metric => <div key={metric.label}><div className="metric-label"><strong>{metric.label}</strong><span>{metric.value} / {metric.max}</span></div><progress aria-label={metric.label} value={metric.value} max={metric.max}/><p>{metric.evidence}</p></div>)}
    </div>
  </div>;
}

export function WorkspacePreview() {
  const [view, setView] = useState<'interview' | 'score'>('interview');
  return <section className="workspace-preview" aria-label="Synk IN product preview">
    <header className="workspace-bar"><span><PanelsTopLeft size={16}/> Synk IN <ChevronRight size={13}/> Candidate workspace</span><small><i/> Interactive sample</small></header>
    <div className="workspace-body">
      <div className="workspace-nav" role="group" aria-label="Preview views">
        <p>WORKSPACE</p>
        <button aria-pressed={view === 'interview'} onClick={() => setView('interview')}><BriefcaseBusiness size={16}/> Interview invite</button>
        <button aria-pressed={view === 'score'} onClick={() => setView('score')}><ScanLine size={16}/> Synk Score</button>
        <Link href="/synkie"><CircleHelp size={16}/> Meet Synkie</Link>
      </div>
      <div className="workspace-stage">
        <div className="workspace-crumb"><span>{view === 'interview' ? 'Hiring / Interview invite' : 'Hiring / Synk Score'}</span><span><ShieldCheck size={14}/> Sample data</span></div>
        {view === 'interview' ? <InterviewPreview/> : <ScorePreview/>}
      </div>
    </div>
  </section>;
}
