import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { profile, experience, projects, education, certifications, tools, concepts } from './content';
import { Icon, TechIcon } from './Icons';
import './styles.css';

const navItems = [
  ['experience', 'Experience'], ['projects', 'Projects'],
  ['education', 'Education'], ['skills', 'Skills'],
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(() => window.scrollY > 12);
  const initials = profile.name.split(' ').filter(Boolean).slice(0, 2).map(part => part[0]).join('');
  useEffect(() => {
    function updateActive() {
      setScrolled(window.scrollY > 12);
      let current = '';
      for (const id of ['experience', 'projects', 'education', 'skills']) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= 150) current = id;
      }
      setActive(current);
    }
    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive);
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, []);
  return <header className={scrolled ? "site-header scrolled" : "site-header"}>
    <div className="header-inner wrap">
      <a className="brand" href="#top" onClick={() => setMenuOpen(false)} aria-label={profile.name + ' home'}>
        <span className="brand-mark">{initials}</span><span className="brand-name">{profile.name}</span>
      </a>
      <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => setMenuOpen(!menuOpen)}>
        <Icon name={menuOpen ? 'close' : 'menu'} />
      </button>
      <nav id="main-nav" className={menuOpen ? 'main-nav open' : 'main-nav'} aria-label="Main navigation">
        {navItems.map(([id, label]) => <a key={id} href={'#' + id} className={active === id ? 'active' : ''} onClick={() => setMenuOpen(false)}>{label}</a>)}
        <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>Contact <Icon name="diagonal" size={15}/></a>
      </nav>
    </div>
  </header>;
}

function BinaryField() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    if (!context) return;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let digits = [];
    let width = 0;
    let height = 0;
    let timer;
    function draw() {
      context.clearRect(0, 0, width, height);
      context.font = '12px monospace';
      context.fillStyle = '#8792a1';
      for (const digit of digits) context.fillText(digit.value, digit.x, digit.y);
    }
    function resize() {
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      context.setTransform(scale, 0, 0, scale, 0, 0);
      digits = [];
      for (let row = 0, y = 18; y < height + 12; row++, y += 28) {
        for (let x = row % 2 ? 24 : 0; x < width; x += 70) {
          for (let column = 0; column < 6; column++) {
            digits.push({ x: x + column * 9, y, value: String((row + column) % 2) });
          }
        }
      }
      draw();
    }
    function animate() {
      if (preference.matches || document.hidden || !digits.length) return;
      for (let i = 0; i < Math.max(1, digits.length * .04); i++) {
        const digit = digits[Math.floor(Math.random() * digits.length)];
        digit.value = digit.value === '0' ? '1' : '0';
      }
      draw();
    }
    function configure() {
      window.clearInterval(timer);
      if (!preference.matches) timer = window.setInterval(animate, 800);
    }
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();
    configure();
    preference.addEventListener('change', configure);
    return () => {
      observer.disconnect();
      window.clearInterval(timer);
      preference.removeEventListener('change', configure);
    };
  }, []);
  return <canvas ref={canvasRef} className="binary-field" aria-hidden="true"/>;
}

function TechnologyOrbit() {
  const [reducedMotion, setReducedMotion] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReducedMotion(preference.matches);
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);
  const path = 'M200 16 A184 184 0 1 1 200 384 A184 184 0 1 1 200 16';
  return <svg className="portrait-orbit" viewBox="0 0 400 400" fill="none" aria-hidden="true">
    <path className="orbit-dots" d={path} stroke="currentColor" strokeWidth="2" strokeDasharray="1 8" strokeLinecap="round"/>
    {profile.featuredTools.map((name, index) => {
      const angle = -Math.PI / 2 + index * 2 * Math.PI / profile.featuredTools.length;
      const position = 'translate(' + (200 + 184 * Math.cos(angle)) + ' ' + (200 + 184 * Math.sin(angle)) + ')';
      return <g key={name} transform={reducedMotion ? position : undefined}>
        {!reducedMotion && <animateMotion dur="32s" begin={(-32 * index / profile.featuredTools.length) + 's'} repeatCount="indefinite" path={path}/>}
        <circle r="15" fill="white" stroke="#bad1f2" strokeWidth="1.3"/>
        <g transform="translate(-9 -9)"><TechIcon name={name} size={18}/></g>
      </g>;
    })}
  </svg>;
}

function CareerPath() {
  return <div className="career-path" aria-label="Professional journey">
    <div className="career-stop">
      <p>Java Developer at</p>
      <img className="company-logo coforge-logo" src={import.meta.env.BASE_URL + 'coforge.svg'} alt="Coforge"/>
    </div>
    <svg className="career-connector" viewBox="0 0 60 50" fill="none" aria-hidden="true">
      <path className="career-dots" d="M8 3C51 5 48 29 23 42" stroke="currentColor" strokeWidth="2" strokeDasharray="2 5" strokeLinecap="round"/>
      <path d="m26 34-4 9 10-1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
    <div className="career-stop">
      <p>Previously interned at</p>
      <img className="company-logo infosys-logo" src={import.meta.env.BASE_URL + 'infosys.svg'} alt="Infosys"/>
    </div>
  </div>;
}

function Hero() {
  const portraitUrl = profile.photo && /^(https?:|data:)/.test(profile.photo)
    ? profile.photo
    : import.meta.env.BASE_URL + (profile.photo || 'portrait-placeholder.svg').replace(/^\/+/, '');
  return <section className="hero wrap" id="top" aria-labelledby="hero-title">
    <div className="hero-intro">
      <p className="hero-greeting">Hi, I’m</p>
      <h1 id="hero-title">{profile.name}<span className="name-dot">.</span></h1>
      <p className="hero-role">{profile.role}</p>
      <svg className="hero-arrow" viewBox="0 0 140 75" fill="none" aria-hidden="true">
        <path className="career-dots" d="M5 54C39 75 66 3 127 20" stroke="currentColor" strokeWidth="1.8" strokeDasharray="2 6" strokeLinecap="round"/>
        <path d="m120 13 9 8-11 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
      <div className="featured-tools">
        <p className="small-label">Technologies I use</p>
        <div className="tech-list">{profile.featuredTools.map(name => <span className="tech-item" key={name}><TechIcon name={name} size={23}/><span>{name}</span></span>)}</div>
      </div>
    </div>
    <figure className={'hero-portrait' + (profile.photo ? ' has-photo' : '')}>
      <TechnologyOrbit/>
      {profile.photo && <svg className="portrait-clip-defs" width="0" height="0" aria-hidden="true">
        <defs><clipPath id="portrait-cutout" clipPathUnits="objectBoundingBox">
          <path d="M0 0H1V.57C1 .82 .76 1 .5 1C.24 1 0 .82 0 .57Z"/>
        </clipPath></defs>
      </svg>}
      <img src={portraitUrl} alt={profile.photo ? 'Portrait of ' + profile.name : 'Illustrated portrait placeholder'} />
      {!profile.photo && <figcaption>Portrait placeholder</figcaption>}
    </figure>
    <div className="hero-aside">
      <CareerPath/>
      <p className="career-focus">Focused on Spring Boot, Hibernate and scalable backend systems.</p>
      <div className="hero-actions">
        <a className="button primary" href="#projects">View projects <Icon name="arrow" size={18}/></a>
        <a className="button secondary" href="#contact">Get in touch</a>
      </div>
    </div>
    <a className="hero-scroll" href="#experience">
      <span className="scroll-mouse" aria-hidden="true"><i/></span>
      Scroll to explore
    </a>
  </section>;
}

function SectionHeading({ icon, title, subtitle }) {
  return <div className="section-heading">
    <span className="section-icon"><Icon name={icon} size={22}/></span>
    <div><h2>{title}</h2>{subtitle && <p>{subtitle}</p>}</div>
  </div>;
}

function EmptySection({ children }) {
  return <p className="empty-section">{children}</p>;
}

function Tags({ items }) {
  return <div className="tags">{items.map(item => <span key={item}>{item}</span>)}</div>;
}

function Experience() {
  return <section id="experience" className="section band">
    <div className="wrap">
      <SectionHeading icon="briefcase" title="Experience" subtitle="A look at my professional journey."/>
      {experience.length === 0 && <EmptySection>Experience details coming soon.</EmptySection>}
      <div className="experience-list">{experience.map((item, index) => <article className="experience-card" key={item.company + index}>
        <div className="experience-main">
          <h3>{item.role}</h3>
          <p className="company">{item.company}</p>
          <p className="card-description">{item.description}</p>
          <Tags items={item.skills}/>
        </div>
        <div className="experience-meta"><span>{item.period}</span><span><Icon name="pin" size={15}/> {item.location}</span></div>
      </article>)}</div>
    </div>
  </section>;
}

function ProjectArt({ type }) {
  return <div className={'project-art ' + type} aria-hidden="true">
    <div className="mock-window">
      <div className="mock-bar"><i/><i/><i/><span/></div>
      {type === 'board' ? <div className="mock-board">
        {[0, 1, 2].map((n) => <div className="mock-column" key={n}><b/><div/><div/>{n !== 1 && <div/>}</div>)}
      </div> : <div className="mock-chart">
        <div className="mock-metrics"><i/><i/><i/></div>
        <div className="chart-bars">{[35, 54, 44, 68, 58, 83, 72, 96, 79].map((height, i) => <i key={i} style={{height: height + '%'}}/>)}</div>
      </div>}
    </div>
  </div>;
}

function ProjectDialog({ project, onClose }) {
  const dialog = useRef(null);
  useEffect(() => {
    const element = dialog.current;
    element.showModal();
    return () => { if (element.open) element.close(); };
  }, []);
  return <dialog ref={dialog} className="project-dialog" onClose={onClose} onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
    <div className="dialog-content">
      <button type="button" className="dialog-close" aria-label="Close project details" onClick={() => dialog.current.close()}><Icon name="close"/></button>
      <p className="small-label">{project.category}</p>
      <h2>{project.name}</h2>
      <p>{project.detail}</p>
      <Tags items={project.skills}/>
      {project.url && <a className="button primary" href={project.url} target="_blank" rel="noreferrer">Visit project <Icon name="diagonal" size={17}/></a>}
    </div>
  </dialog>;
}

function Projects() {
  const [selected, setSelected] = useState(null);
  return <section id="projects" className="section">
    <div className="wrap">
      <SectionHeading icon="grid" title="Projects" subtitle="Selected work and side projects."/>
      {projects.length === 0 && <EmptySection>Project details coming soon.</EmptySection>}
      <div className="project-grid">{projects.map(project => <article className="project-card" key={project.name}>
        <ProjectArt type={project.art}/>
        <div className="project-body">
          <p className="project-category">{project.category}</p>
          <h3>{project.name}</h3>
          <p className="card-description">{project.description}</p>
          <Tags items={project.skills}/>
          <button className="text-button" type="button" onClick={() => setSelected(project)}>Project details <Icon name="arrow" size={17}/></button>
        </div>
      </article>)}</div>
      {selected && <ProjectDialog project={selected} onClose={() => setSelected(null)}/>}
    </div>
  </section>;
}

function Credentials() {
  return <>
    <section id="education" className="section band">
      <div className="wrap">
        <SectionHeading icon="education" title="Education"/>
        {education.length === 0 && <EmptySection>Education details coming soon.</EmptySection>}
        <div className="credential-list">{education.map(item => <article className="credential-card" key={item.degree}>
          <div><h3>{item.degree}</h3><p className="company">{item.institution}</p><p className="card-description">{item.detail}</p></div>
          <span className="date-label">{item.period}</span>
        </article>)}</div>
      </div>
    </section>
    <section id="certifications" className="section">
      <div className="wrap">
        <SectionHeading icon="award" title="Certifications"/>
        {certifications.length === 0 && <EmptySection>Certification details coming soon.</EmptySection>}
        <div className="credential-list">{certifications.map(item => <article className="credential-card" key={item.name}>
          <div><h3>{item.name}</h3>{item.issuer && <p className="company">{item.issuer}</p>}</div>
          {item.year && <span className="date-label">{item.year}</span>}
        </article>)}</div>
      </div>
    </section>
  </>;
}

function Skills() {
  return <section id="skills" className="section band">
    <div className="wrap">
      <SectionHeading icon="code" title="Tools & technologies" subtitle="The tools I use and how I use them."/>
      <div className="skills-grid">{tools.map(tool => <article className="skill-card" key={tool.name}>
        <span className="skill-icon"><TechIcon name={tool.name} size={25}/></span>
        <div><h3>{tool.name}</h3><p>{tool.description}</p></div>
      </article>)}</div>
      <div className="concepts"><h3>Computer science concepts</h3><Tags items={concepts}/></div>
    </div>
  </section>;
}

function Contact() {
  return <footer id="contact" className="contact">
    <div className="wrap">
      <div className="contact-row">
        <div><h2>Get in touch</h2><p>{profile.email ? 'Have a project or opportunity in mind? Let’s connect.' : 'Contact details coming soon.'}</p></div>
        {profile.email && <a className="button primary" href={'mailto:' + profile.email}><Icon name="mail" size={18}/> Email me</a>}
      </div>
      <div className="footer-line"><span>© {new Date().getFullYear()} {profile.name}</span><div className="footer-links">
        {profile.github && <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>}
        {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
        <a href="#top">Back to top ↑</a>
      </div></div>
    </div>
  </footer>;
}

function App() {
  useEffect(() => { document.title = profile.name + ' | Portfolio'; }, []);
  return <><BinaryField/><a className="skip-link" href="#main">Skip to content</a><Header/><main id="main"><Hero/><Experience/><Projects/><Credentials/><Skills/></main><Contact/></>;
}

createRoot(document.getElementById('root')).render(<App/>);
