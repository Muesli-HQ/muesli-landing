import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight, ArrowUp, ArrowLeft, ArrowUpRight, AudioLines, BookOpen, CalendarDays, Check,
  ChevronDown, Clock, Copy, Cpu, Download, History, Keyboard, MessageCircle, Mic2, Minus,
  Plus, Search, Settings, Smartphone, Square, SquarePen, Users, X,
} from 'lucide-react';
import { windowsProduct } from './platform.js';

function Disclosure({ className, label, title, children }) {
 const menuRef = useRef(null);
 useEffect(() => {
  const closeOutside = (event) => {
   const menu = menuRef.current;
   if (menu?.open && !menu.contains(event.target)) menu.open = false;
  };
  const closeOnEscape = (event) => {
   const menu = menuRef.current;
   if (event.key === 'Escape' && menu?.open) {
    menu.open = false;
    menu.querySelector('summary')?.focus();
   }
  };
  document.addEventListener('click', closeOutside);
  document.addEventListener('focusin', closeOutside);
  document.addEventListener('keydown', closeOnEscape);
  return () => {
   document.removeEventListener('click', closeOutside);
   document.removeEventListener('focusin', closeOutside);
   document.removeEventListener('keydown', closeOnEscape);
  };
 }, []);
 return (
   <details ref={menuRef} className={className} onClick={event => {
     if (event.target.closest('a')) event.currentTarget.open = false;
   }}>
     <summary aria-label={label}>{title}<ChevronDown className="m-chevron" size={16} aria-hidden="true"/></summary>
     {children}
   </details>
 );
}

export function WindowsProductMenu() {
 const links = [
  { title: 'Dictation', description: 'Hold F8 to type by voice', href: '#dictation', Icon: Mic2 },
  { title: 'Meeting notes', description: 'Record both sides of a call', href: '#meeting-notes', Icon: CalendarDays },
  { title: 'Chat', description: 'Ask about past conversations', href: '#chat', Icon: MessageCircle },
 ];
 return (
   <Disclosure className="nav-feature-menu m-product-menu" title="Product">
     <div className="nav-dropdown m-product-dropdown pc-products">
       <div className="m-product-grid">
         {links.map(({title,description,href,Icon}) => (
           <a href={href} key={title}>
             <span className="m-product-icon"><Icon size={19}/></span>
             <span><strong>{title}</strong><small>{description}</small></span>
             <ArrowRight size={15} className="m-menu-arrow"/>
           </a>
         ))}
       </div>
     </div>
   </Disclosure>
 );
}

function WindowsLogo() {
  return <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
    <path d="M1 1h10.3v10.3H1zm11.7 0H23v10.3H12.7zM1 12.7h10.3V23H1zm11.7 0H23V23H12.7z"/>
  </svg>;
}

const platforms = [
  { id: 'mac', title: 'macOS', info: 'Apple Silicon · macOS 14.2+', path: '/mac', href: '/download/', logo: <i className="apple-mark" aria-hidden="true" /> },
  { id: 'windows', title: 'Windows', info: 'Microsoft Store · x64 PCs', path: '/windows', href: windowsProduct.downloadUrl, logo: <WindowsLogo /> },
  { id: 'ios', title: 'iPhone', info: 'Coming soon', path: '/ios', logo: <Smartphone size={19} /> },
];

function PlatformLinks({ current, download }) {
  return <div className="platform-options">
    {platforms.filter(p => !download || p.href).map(p =>
      <a key={p.id} href={download ? p.href : p.path} aria-current={!download && current === p.id ? 'page' : undefined}>
        {p.logo}
        <span><strong>{p.title}</strong><small>{p.info}</small></span>
        {download ? (p.id === 'windows' ? <ArrowUpRight size={16}/> : <Download size={16}/>) : current === p.id ? <Check size={16}/> : <ArrowRight size={16}/>}
      </a>
    )}
  </div>;
}

export function PlatformsMenu() {
  return <Disclosure className="nav-feature-menu platforms-menu" title="Platforms">
    <PlatformLinks current="windows" />
  </Disclosure>;
}

export function WindowsDownload() {
  return <div className="desktop-download">
    <a className="primary-cta download-cta" href={windowsProduct.downloadUrl}>
      <WindowsLogo />Get for Windows
    </a>
    <Disclosure className="download-picker" label="More download options">
      <PlatformLinks download />
    </Disclosure>
  </div>;
}

const examples = [
  { id: 'dictation', name: 'Dictation', icon: Mic2 },
  { id: 'meeting-notes', name: 'Meeting notes', icon: CalendarDays },
  { id: 'chat', name: 'Chat', icon: MessageCircle },
];

const pcNavigation = [
  [Clock, 'Timeline'], [AudioLines, 'Dictations', 'dictation'], [Users, 'Meetings', 'meeting-notes'],
  [MessageCircle, 'Chat', 'chat'], [BookOpen, 'Dictionary'], [Cpu, 'Models'], [Keyboard, 'Shortcuts'], [Settings, 'Settings'],
];

function WindowsExample({ active }) {
  return <div className="pc-screen" role="img" aria-label={`muesli for Windows, ${active.name} with sample workshop content`}>
    <div className="pc-window" aria-hidden="true">
      <div className="pc-rail">
        <strong><i/>muesli</strong><small>Hi, Maya</small>
        <span><Search/>Search…</span>
        {pcNavigation.map(([Icon, name, id]) =>
          <span key={name} className={active.id === id ? 'pc-current' : ''}><Icon/>{name}</span>
        )}
      </div>
      <div className="pc-controls"><Minus/><Square/><X/></div>
      <div className="pc-content" key={active.id}>
        {active.id === 'dictation' && <>
          <div className="pc-heading">Dictations <span><Mic2/> Start Dictation</span></div>
          <small>TODAY</small>
          <div className="pc-history">
            <div><time>12:51 PM</time>The studio is booked for Saturday. Can you send the address to everyone who signed up?</div>
            <div><time>12:37 PM</time>Let’s keep the first ten minutes for coffee and introductions.</div>
            <div><time>12:33 PM</time>I’ll bring the sketchbooks. Could you pick up a few extra pencils on the way?</div>
          </div>
          <div className="pc-record"><img src="/brand/muesli-icon.png" alt="" loading="lazy"/>
            {[2,4,3,5,4,2,3,5,2,4,3,2].map((h,i)=><i key={i} style={{height:h+'cqw',animationDelay:-i*.16+'s'}}/>)} 0:06
          </div>
          <small>Hold F8 to dictate</small>
        </>}
        {active.id === 'meeting-notes' && <>
          <div className="pc-heading">Saturday sketch workshop</div>
          <div className="pc-tools"><CalendarDays/>Today, 11:30 AM · 18 min</div>
          <div className="pc-tabs"><b>Notes</b> Transcript</div>
          <div className="pc-doc">
            <strong>Workshop plan</strong>
            <p>We’ll open the studio at 10 am and start with a short drawing exercise.</p>
            <strong>Next steps</strong>
            <ul><li>Maya will email the new studio address.</li><li>Leo will bring sketchbooks and pencils for 12.</li><li>Sam will set up the tables by 9:45 am.</li></ul>
          </div>
        </>}
        {active.id === 'chat' && <>
          <div className="pc-tools"><ArrowLeft/>Chat <History/> Workshop follow-up <SquarePen/>New chat</div>
          <div className="pc-bubble">What did we agree to bring on Saturday?</div>
          <div className="pc-tools"><Search/>2 research steps <ChevronDown/></div>
          <p>Leo is bringing <b>sketchbooks and pencils for 12 people.</b> Sam will set up the tables by 9:45 am.</p>
          <div className="pc-tools"><Copy/>Copy <Download/>Export</div>
          <div className="pc-compose">What’s on your mind? Type / for skills.<div className="pc-tools"><Plus/>Saved history <ArrowUp/></div></div>
        </>}
      </div>
    </div>
  </div>;
}

export function WindowsDemo() {
  const [active, setActive] = useState(examples[0]);
  useEffect(() => {
    const showFromLink = () => {
      const next = examples.find(e => e.id === location.hash.slice(1));
      if (next) setActive(next);
    };
    showFromLink();
    window.addEventListener('hashchange', showFromLink);
    return () => window.removeEventListener('hashchange', showFromLink);
  }, []);

  return <section className="notes-section desktop-demo" id="notes">
    <div className="demo-copy" id="features">
      <h2>Speak. muesli takes care of the rest.</h2>
      <div className="demo-options" role="group" aria-label="Choose a demo">
        {examples.map(({id,name,icon:Icon},index) => (
          <button type="button" key={id} id={id} aria-pressed={id===active.id}
            aria-controls="demo-screen" onClick={() => {
              setActive(examples[index]);
              if (examples.some(item => '#' + item.id === location.hash)) {
                history.replaceState(history.state, '', '#' + id);
              }
              if (window.innerWidth <= 900) document.getElementById('demo-screen')?.scrollIntoView({ block: 'nearest' });
            }}>
            <Icon size={21}/>
            <span><strong>{name}</strong>
              {id==='dictation' && <>Hold <kbd>F8</kbd>, speak and release. muesli types your words into the app you’re using.</>}
              {id==='meeting-notes' && 'Record both sides of your call without a bot. Review the transcript and save your notes on your PC.'}
              {id==='chat' && 'Ask who’s bringing the sketchbooks. muesli finds the answer in your saved meetings.'}
            </span>
            <ArrowRight size={18}/>
          </button>
        ))}
      </div>
    </div>
    <div id="demo-screen">
      <WindowsExample active={active}/>
    </div>
  </section>;
}
