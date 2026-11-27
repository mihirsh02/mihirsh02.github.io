import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import portfolio from '../data/portfolio-data.json';
import './styles.css';

const assetUrls = import.meta.glob('../assets/**/*', {
  eager: true,
  import: 'default',
  query: '?url'
});

const sections = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Projects', 'projects'],
  ['Experience', 'experience'],
  ['Research', 'research'],
  ['Contact', 'contact']
];

const navItems = [
  ['About', '/'],
  ['Experience', '/experience'],
  ['Projects', '/projects'],
  ['Research', '/research'],
  ['Contact', '/contact']
];

const resumeUrl = 'https://drive.google.com/file/d/1baZs7h9TqtOZNKNRgWFGMYVWbu6cgjn-/view?usp=drive_link';

const commandNames = ['help', 'about', 'skills', 'projects', 'project', 'experience', 'research', 'contact', 'resume', 'socials', 'status', 'date', 'snake', 'goto', 'clear'];

function assetUrl(path) {
  return assetUrls[`../${path}`] || path;
}

function Icon({ name, className = '' }) {
  const props = {
    className,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true
  };

  if (name === 'arrow') return <svg {...props}><path d="M12 5v14M5 12l7 7 7-7" /></svg>;
  if (name === 'left') return <svg {...props}><path d="m15 18-6-6 6-6" /></svg>;
  if (name === 'right') return <svg {...props}><path d="m9 18 6-6-6-6" /></svg>;
  if (name === 'download') return <svg {...props}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><path d="m7 10 5 5 5-5M12 15V3" /></svg>;
  if (name === 'sun') return <svg {...props}><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></svg>;
  if (name === 'moon') return <svg {...props}><path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" /></svg>;
  if (name === 'github') return <svg {...props} fill="currentColor" stroke="none"><path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.02c-3.1.67-3.76-1.32-3.76-1.32-.5-1.29-1.23-1.63-1.23-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.16 1.71 1.16 1 1.71 2.62 1.22 3.26.93.1-.72.39-1.22.71-1.5-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.21 1.16-2.99-.12-.28-.5-1.42.11-2.95 0 0 .95-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.06-1.14 3.06-1.14.6 1.53.22 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.29-2.61 5.23-5.1 5.51.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" /></svg>;
  if (name === 'linkedin') return <svg {...props} fill="currentColor" stroke="none"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.23 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.23 0Z" /></svg>;
  if (name === 'mail') return <svg {...props}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>;
  return null;
}

function Header({ activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 50);
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className={`nav${scrolled ? ' scroll' : ''}`} id="nav">
      <div className="nav__container">
        <a href="/" className="nav__logo" onClick={closeMenu}>{portfolio.personal.name}</a>
        <div className={`nav__menu${menuOpen ? ' active' : ''}`} id="nav-menu">
          <ul className="nav__list">
            {navItems.map(([label, href]) => (
              <li className="nav__item" key={href}>
                <a
                  href={href}
                  className={`nav__link${activeSection === href ? ' nav__link--active' : ''}`}
                  onClick={closeMenu}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <button
          className={`nav__toggle${menuOpen ? ' active' : ''}`}
          id="nav-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="nav-menu"
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => setMenuOpen(open => !open)}
        >
          <span /><span /><span />
        </button>
      </div>
    </nav>
  );
}

function SectionIndicator({ activeSection, visible }) {
  return (
    <nav className={`section-transition-indicator${visible ? ' visible' : ''}`} aria-label="Section navigation">
      {sections.filter(([, id]) => id !== 'research').map(([label, id]) => (
        <a
          key={id}
          className={`section-dot${activeSection === id ? ' active' : ''}`}
          data-section={label}
          href={`#${id}`}
          aria-label={`Navigate to ${label} section`}
          aria-current={activeSection === id ? 'location' : undefined}
        />
      ))}
    </nav>
  );
}

function Typewriter() {
  const titles = ['Computer Science Engineer', 'Cloud Computing Specialist', 'Full Stack Developer', 'Problem Solver'];
  const [text, setText] = useState(titles[0]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let titleIndex = 0;
    let characterIndex = titles[0].length;
    let deleting = true;
    let pauseUntil = Date.now() + 1200;

    const timer = window.setInterval(() => {
      if (Date.now() < pauseUntil) return;
      const current = titles[titleIndex];
      characterIndex += deleting ? -1 : 1;
      setText(current.slice(0, characterIndex));

      if (characterIndex === 0) {
        deleting = false;
        titleIndex = (titleIndex + 1) % titles.length;
      } else if (characterIndex === titles[titleIndex].length) {
        deleting = true;
        pauseUntil = Date.now() + 1400;
      }
    }, 75);

    return () => window.clearInterval(timer);
  }, []);

  return <span className="hero__profession" aria-label={text}>{text}</span>;
}

function SnakeGame() {
  const width = 8;
  const height = 8;
  const [snake, setSnake] = useState([[5, 3], [4, 3], [3, 3]]);
  const [food, setFood] = useState([9, 3]);
  const [direction, setDirection] = useState([1, 0]);
  const [running, setRunning] = useState(true);
  const tabHeld = useRef(false);

  const spawnFood = (blocked, currentDirection = direction) => {
    const openCells = [];
    const head = blocked[0];
    const unsafeBehindHead = [head[0] - currentDirection[0], head[1] - currentDirection[1]];
    for (let y = 0; y < height; y += 1) {
      for (let x = 0; x < width; x += 1) {
        const isInterior = x > 0 && x < width - 1 && y > 0 && y < height - 1;
        const isBehindHead = unsafeBehindHead[0] === x && unsafeBehindHead[1] === y;
        if (isInterior && !isBehindHead && !blocked.some(([blockedX, blockedY]) => blockedX === x && blockedY === y)) openCells.push([x, y]);
      }
    }
    return openCells[Math.floor(Math.random() * openCells.length)] || [1, 1];
  };

  useEffect(() => {
    const onKey = event => {
      if (event.key === 'Tab') {
        event.preventDefault();
        tabHeld.current = true;
        return;
      }
      if (event.key === 'Enter' && tabHeld.current) {
        event.preventDefault();
        restart();
        return;
      }
      const moves = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };
      const next = moves[event.key];
      if (!next || (next[0] === -direction[0] && next[1] === -direction[1])) return;
      event.preventDefault();
      setDirection(next);
    };
    const onKeyUp = event => { if (event.key === 'Tab') tabHeld.current = false; };
    window.addEventListener('keydown', onKey);
    window.addEventListener('keyup', onKeyUp);
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('keyup', onKeyUp); };
  }, [direction]);

  useEffect(() => {
    if (!running) return undefined;
    const timer = window.setInterval(() => {
      setSnake(current => {
        const head = current[0];
        const next = [head[0] + direction[0], head[1] + direction[1]];
        const hitWall = next[0] < 0 || next[0] >= width || next[1] < 0 || next[1] >= height;
        const hitSelf = current.some(([x, y]) => x === next[0] && y === next[1]);
        if (hitWall || hitSelf) { setRunning(false); return current; }
        const ate = next[0] === food[0] && next[1] === food[1];
        if (ate) {
          const grownSnake = [next, ...current];
          setFood(spawnFood(grownSnake, direction));
          return grownSnake;
        }
        return [next, ...current.slice(0, -1)];
      });
    }, 180);
    return () => window.clearInterval(timer);
  }, [direction, food, running]);

  const restart = () => { const startingSnake = [[5, 3], [4, 3], [3, 3]]; setSnake(startingSnake); setFood(spawnFood(startingSnake)); setDirection([1, 0]); setRunning(true); };
  return <div className="snake-game" aria-label="Snake game">
    <div className="snake-board" style={{ '--snake-columns': width }}>
      {Array.from({ length: width * height }, (_, index) => {
        const point = [index % width, Math.floor(index / width)];
        const isSnake = snake.some(([x, y]) => x === point[0] && y === point[1]);
        const isFood = food[0] === point[0] && food[1] === point[1];
        return <span className={`snake-cell${isSnake ? ' snake-cell--body' : ''}${isFood ? ' snake-cell--food' : ''}`} key={index} />;
      })}
    </div>
    <span>{running ? 'Arrow keys to move' : 'Game over'} · score {snake.length - 3}</span>
    <button
      type="button"
      onClick={restart}
    >restart <small>(tab+enter)</small></button>
  </div>;
}

function TerminalOutput({ command, data, onNavigate }) {
  const projects = data.projects || [];
  const findProject = (query) => {
    const normalized = query.toLowerCase();
    return projects.find(project => project.title.toLowerCase() === normalized)
      || projects.find(project => project.title.toLowerCase().includes(normalized));
  };

  if (command === 'help') {
    return <p>Commands: help, about, skills, projects, experience, research, contact, resume, socials, status, date, snake, goto, clear. Tip: use <code>help &lt;command&gt;</code> for details.</p>;
  }
  if (command === 'help projects' || command === 'help project') {
    return <p>Project commands: projects · project &lt;name&gt; · project &lt;name&gt; link · project names: Ivo, UniDash, Health Repository, Unicart</p>;
  }
  if (command === 'help experience') return <p>Experience commands: experience · goto experience</p>;
  if (command === 'help research') return <p>Research commands: research · goto research</p>;
  if (command === 'help contact') return <p>Contact commands: contact · socials · goto contact</p>;
  if (command === 'help snake') return <p>Snake commands: snake · use arrow keys to move · press Tab + Enter together to restart</p>;
  if (command === 'help experience') return <p>Experience: experience · experience latest · experience count · goto experience</p>;
  if (command === 'help research') return <p>Research: research · research paper · research methods · goto research</p>;
  if (command === 'help contact') return <p>Contact: contact · contact email · socials · goto contact</p>;
  if (command === 'help skills') return <p>Skills: skills · skills languages · skills frameworks · skills cloud · skills security</p>;
  if (command === 'help about') return <p>About: about · about focus · goto about</p>;
  if (command === 'help resume') return <p>Resume: resume opens the current resume in a new tab.</p>;
  if (command === 'help socials') return <p>Socials: socials · socials github · socials linkedin</p>;
  if (command === 'about') {
    return <><strong>{data.personal.name} — Software Developer</strong><p>I build dependable cloud systems, full-stack products, and developer tools that turn complex problems into useful experiences.</p></>;
    return <><strong>{data.personal.name} — {data.personal.title}</strong><p>{data.personal.bio}</p></>;
  }
  if (command === 'skills') {
    return Object.entries(data.about.skills).map(([category, skills]) => (
      <p key={category}><strong>{category.replaceAll('_', ' ')}:</strong> {skills.join(', ')}</p>
    ));
  }
  if (command.startsWith('skills ')) {
    const category = command.slice(7).trim().replace(' ', '_');
    const match = Object.entries(data.about.skills).find(([name]) => name.startsWith(category));
    return match ? <p><strong>{match[0].replaceAll('_', ' ')}:</strong> {match[1].join(', ')}</p> : <p>Skill category not found. Try <code>help skills</code>.</p>;
  }
  if (command === 'about focus') return <p>Focus: cloud systems · full-stack products · applied research · developer tooling.</p>;
  if (command === 'projects') {
    return <>{projects.map(project => (
      <p key={project.id}>
        <strong>{project.title}</strong>
        {project.demoUrl && <> · <a href={project.demoUrl} target="_blank" rel="noreferrer">Demo</a></>}
        {project.sourceUrl && <> · <a href={project.sourceUrl} target="_blank" rel="noreferrer">Source</a></>}
      </p>
    ))}<p>Tip: run <code>help projects</code> for project commands.</p></>;
  }
  if (command.startsWith('project ')) {
    const requestedProject = command.slice(8).trim();
    const wantsLink = requestedProject.endsWith(' link');
    const projectName = wantsLink ? requestedProject.slice(0, -5).trim() : requestedProject;
    const project = findProject(projectName);
    if (!project) return <p>Project not found. Type <code>projects</code> to see available projects.</p>;
    if (wantsLink) {
      if (project.privateRepo) return <p><strong>{project.title}:</strong> TCS private repo</p>;
      if (!project.sourceUrl) return <p><strong>{project.title}:</strong> No public repository link.</p>;
      return <p><strong>{project.title}:</strong> <a href={project.sourceUrl} target="_blank" rel="noreferrer">{project.sourceUrl}</a></p>;
    }
    return (
      <>
        <strong>{project.title}</strong>
        <p>{project.description}</p>
        <p><strong>Technologies:</strong> {project.technologies.join(', ')}</p>
        {(project.demoUrl || project.sourceUrl) && (
          <p>
            <strong>Links:</strong>{' '}
            {project.demoUrl && <><a href={project.demoUrl} target="_blank" rel="noreferrer">Live demo</a>{project.sourceUrl && ' · '}</>}
            {project.sourceUrl && <a href={project.sourceUrl} target="_blank" rel="noreferrer">Source code</a>}
          </p>
        )}
      </>
    );
  }
  if (command === 'experience') {
    return data.experience.map(item => (
      <p key={item.id}><strong>{item.position} at {item.company}</strong> — {item.duration}</p>
    ));
  }
  if (command === 'experience latest') return <p><strong>{data.experience[0]?.position} at {data.experience[0]?.company}</strong> — {data.experience[0]?.duration}</p>;
  if (command === 'experience count') return <p>{data.experience.length} experience entries listed.</p>;
  if (command === 'research') {
    return data.research.map(item => <p key={item.id}><strong>{item.title}</strong> — {item.year}</p>);
  }
  if (command === 'research paper') return data.research.map(item => <p key={item.id}><strong>{item.title}</strong> · <a href={item.pdfUrl} target="_blank" rel="noreferrer">Open paper ↗</a></p>);
  if (command === 'research methods') return data.research.map(item => <p key={item.id}><strong>{item.title}:</strong> {item.technologies.join(', ')}</p>);
  if (command === 'contact') {
    return <p>Email: <a href={`mailto:${data.personal.email}`}>{data.personal.email}</a></p>;
  }
  if (command === 'contact email') return <p><a href={`mailto:${data.personal.email}`}>{data.personal.email}</a></p>;
  if (command === 'resume') {
    return <p><a href={resumeUrl} target="_blank" rel="noreferrer">Open Mihir Sharma's resume ↗</a></p>;
  }
  if (command === 'socials') {
    return <p>GitHub: <a href={`https://github.com/${data.personal.social.github}`} target="_blank" rel="noreferrer">github.com/{data.personal.social.github}</a> · LinkedIn: <a href={`https://linkedin.com/in/${data.personal.social.linkedin}`} target="_blank" rel="noreferrer">linkedin.com/in/{data.personal.social.linkedin}</a></p>;
  }
  if (command === 'socials github') return <p><a href={`https://github.com/${data.personal.social.github}`} target="_blank" rel="noreferrer">github.com/{data.personal.social.github} ↗</a></p>;
  if (command === 'socials linkedin') return <p><a href={`https://linkedin.com/in/${data.personal.social.linkedin}`} target="_blank" rel="noreferrer">linkedin.com/in/{data.personal.social.linkedin} ↗</a></p>;
  if (command === 'status') {
    return <p><strong>Currently:</strong> building cloud systems, full-stack products, and developer tools.</p>;
  }
  if (command === 'date') {
    return <p>{new Intl.DateTimeFormat('en-IN', { dateStyle: 'full' }).format(new Date())}</p>;
  }
  if (command === 'snake') return <SnakeGame />;
  if (command.startsWith('goto ')) {
    const section = command.slice(5).trim().toLowerCase();
    if (!sections.some(([, id]) => id === section) || section === 'home') {
      return <p>Choose a section: about, projects, experience, research, or contact.</p>;
    }
    onNavigate(section);
    return <p>Opening the {section} section…</p>;
  }
  if (command === 'clear' || command === 'cls') return null;
  return <p>Command not found. Type <code>help</code> to see available commands.</p>;
}

function Terminal({ data }) {
  const [command, setCommand] = useState('');
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(0);
  const [atBottom, setAtBottom] = useState(true);
  const outputRef = useRef(null);
  const inputRef = useRef(null);
  const execute = (event) => {
    event.preventDefault();
    const value = command.trim();
    if (!value) return;
    if (value.toLowerCase() === 'clear' || value.toLowerCase() === 'cls') {
      setHistory([]);
    } else {
      setHistory(entries => [...entries, value]);
    }
    setHistoryIndex(0);
    setCommand('');
  };

  useLayoutEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
      setAtBottom(true);
    }
  }, [history]);

  const handleTerminalScroll = event => {
    const terminal = event.currentTarget;
    setAtBottom(terminal.scrollHeight - terminal.scrollTop - terminal.clientHeight <= 4);
  };

  const handleKeyDown = event => {
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setHistoryIndex(index => {
        const next = Math.min(history.length, index + 1);
        if (next) setCommand(history[history.length - next]);
        return next;
      });
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      setHistoryIndex(index => {
        const next = Math.max(0, index - 1);
        setCommand(next ? history[history.length - next] : '');
        return next;
      });
    }
  };

  const navigate = id => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div className="terminal-wrapper">
      <div className="terminal-header">
        <div className="terminal-controls" aria-hidden="true">
          <span className="terminal-control terminal-control--close" />
          <span className="terminal-control terminal-control--minimize" />
          <span className="terminal-control terminal-control--maximize" />
        </div>
        <div className="terminal-title">mihir@portfolio:~</div>
      </div>
      <div
        className="interactive-terminal"
        ref={outputRef}
        onScroll={handleTerminalScroll}
        onClick={() => inputRef.current?.focus()}
        role="log"
        aria-label="Portfolio command terminal"
        aria-live="polite"
      >
        <div className="terminal-greeting">
          <strong>Mihir Sharma | Portfolio</strong>
          <span>Type 'help' for commands.</span>
          <span>Try help, projects</span>
        </div>
        {history.map((entry, index) => (
          <div className="terminal-entry" key={`${index}-${entry}`}>
            <div className="terminal-echo"><span>guest@portfolio:~$</span> {entry}</div>
            <div className="terminal-result">
              <TerminalOutput command={entry.toLowerCase()} data={data} onNavigate={navigate} />
            </div>
          </div>
        ))}
        <form className={`terminal-command${atBottom ? ' terminal-command--sticky' : ''}`} onSubmit={execute}>
          <label htmlFor="terminal-input">guest@portfolio:~$</label>
          <input
            ref={inputRef}
            id="terminal-input"
            value={command}
            onChange={event => setCommand(event.target.value)}
            onKeyDown={handleKeyDown}
            autoComplete="off"
            spellCheck="false"
            aria-label="Enter a portfolio command"
          />
        </form>
      </div>
    </div>
  );
}

function Hero({ data }) {
  const githubUrl = `https://github.com/${data.personal.social.github}`;
  const linkedinUrl = `https://linkedin.com/in/${data.personal.social.linkedin}`;
  return (
    <section className="hero section" id="home">
      <div className="hero__container container">
        <div className="hero__copy">
          <p className="hero__eyebrow">Computer Science Engineer · Cloud &amp; Full Stack</p>
          <h1 className="hero__title"><span className="hero__name">{data.personal.name}</span></h1>
          <p className="hero__description">I design and build dependable web, cloud, and developer tools that turn complex problems into useful products.</p>
          <div className="hero__actions">
            <a href={resumeUrl} className="btn btn--primary" target="_blank" rel="noreferrer">View Resume ↗</a>
            <a href={githubUrl} className="btn btn--secondary" target="_blank" rel="noreferrer">GitHub</a>
            <a href={linkedinUrl} className="btn btn--secondary" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
        <a className="hero__scroll" href="#about">
          <span className="hero__scroll-icon"><Icon name="arrow" /></span>
          <span className="hero__scroll-text">Scroll Down</span>
        </a>
      </div>
    </section>
  );
}

function InteractivePortfolio({ data }) {
  return (
    <section className="interactive-section section" id="interactive">
      <div className="container interactive-section__grid">
        <div>
          <p className="section__eyebrow">Optional playground</p>
          <h2 className="section__title section__title--left">Explore the terminal</h2>
          <p className="interactive-section__description">Prefer a more technical tour? Use the command line to browse my projects, experience, research, and contact details.</p>
        </div>
        <Terminal data={data} />
      </div>
    </section>
  );
}

function About({ data }) {
  const focusAreas = [
    ['Cloud systems', 'Designing reliable infrastructure and services across AWS and Azure.'],
    ['Full-stack products', 'Building clear, useful interfaces backed by practical APIs and data systems.'],
    ['Applied research', 'Exploring anomaly detection, computer vision, and machine learning for real problems.']
  ];

  return (
    <section className="about section" id="about">
      <div className="container about__grid about__grid--single">
        <div className="about__left">
          <p className="section__eyebrow">A little context</p>
          <h2 className="about__title">I build useful systems with a human point of view.</h2>
          <div className="about__bio">
            <p>I’m Mihir, a software developer focused on cloud infrastructure, full-stack applications, and developer tooling. I enjoy taking ambiguous problems, finding the simplest useful shape, and shipping something people can rely on.</p>
            <p>My work sits at the intersection of product engineering and operations: thoughtful interfaces, dependable services, observable systems, and automation that gives teams time back.</p>
          </div>
          <div className="about__focus-grid">
            {focusAreas.map(([title, description]) => (
              <article className="about__focus" key={title}>
                <span className="about__focus-number" aria-hidden="true" />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ProjectMark({ project }) {
  if (project.title.startsWith('Ivo')) {
    return <svg className="project-mark" viewBox="0 0 64 64" aria-hidden="true"><polygon points="32,3 5,32 32,32" fill="#9a7bff" /><polygon points="32,3 59,32 32,32" fill="#5ee7f7" /><polygon points="5,32 32,32 32,61" fill="#6d4cf0" /><polygon points="59,32 32,32 32,61" fill="#1fc4e0" /></svg>;
  }
  if (project.title.startsWith('UniDash')) {
    return <svg className="project-mark" viewBox="0 0 64 64" aria-hidden="true"><rect x="4" y="10" width="56" height="44" rx="6" fill="#101a2e" stroke="#2a3956" /><polyline points="12,42 22,34 32,38 42,24 52,28" fill="none" stroke="#4da3ff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /><line x1="12" y1="20" x2="26" y2="20" stroke="#3b4a6b" strokeWidth="3" strokeLinecap="round" /></svg>;
  }
  if (project.title.startsWith('Health')) {
    return <svg className="project-mark" viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="tcs-mark-gradient" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ff7a1a" /><stop offset=".55" stopColor="#f0245a" /><stop offset="1" stopColor="#a21cd6" /></linearGradient></defs><text x="32" y="44" textAnchor="middle" fontFamily="Segoe UI, Arial, sans-serif" fontWeight="700" fontSize="32" letterSpacing="-2" fill="url(#tcs-mark-gradient)">tcs</text></svg>;
  }
  return <svg className="project-mark" viewBox="0 0 64 64" aria-hidden="true"><path d="M8 14h8l6 26h26l6-20H18" fill="none" stroke="#8bc34a" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /><circle cx="26" cy="50" r="4" fill="none" stroke="#8bc34a" strokeWidth="3.5" /><circle cx="44" cy="50" r="4" fill="none" stroke="#8bc34a" strokeWidth="3.5" /></svg>;
}

function ProjectCard({ project, index, containerRef }) {
  const timer = useRef(0);
  const scrollIntoView = card => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      const container = containerRef.current;
      if (!container || (!card.matches(':hover') && !card.contains(document.activeElement))) return;
      const containerRect = container.getBoundingClientRect();
      const cardRect = card.getBoundingClientRect();
      const visibleLeft = containerRect.left + container.clientLeft;
      const visibleRight = visibleLeft + container.clientWidth;
      const overflowRight = cardRect.right - (visibleRight - 12);
      const overflowLeft = visibleLeft + 12 - cardRect.left;
      if (overflowRight > 0) container.scrollBy({ left: overflowRight, behavior: 'smooth' });
      else if (overflowLeft > 0) container.scrollBy({ left: -overflowLeft, behavior: 'smooth' });
    }, 350);
  };

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const repositoryUrl = project.sourceUrl;
  const repositoryLabel = project.privateRepo ? 'TCS private repo' : 'Repository';
  const displayTitle = project.title.startsWith('UniDash') ? 'UniDash' : project.title.startsWith('Health') ? 'Health Repository' : project.title.startsWith('Unicart') ? 'Unicart' : project.title;
  const projectColor = project.title.startsWith('Ivo') ? '#7c5cff' : project.title.startsWith('UniDash') ? '#4da3ff' : project.title.startsWith('Health') ? '#f0245a' : '#8bc34a';

  return (
    <article
      className="project__card"
      style={{ animationDelay: `${index * 0.1}s`, '--project-color': projectColor }}
      onMouseEnter={event => scrollIntoView(event.currentTarget)}
      onMouseLeave={() => window.clearTimeout(timer.current)}
      onFocus={event => scrollIntoView(event.currentTarget)}
      tabIndex={0}
      aria-label={`${displayTitle} project details`}
    >
      <div className="project__image">
        <img src={assetUrl(project.image)} alt={displayTitle} className="project__img" loading="lazy" decoding="async" />
        <div className="project__overlay">
          {project.demoUrl && <a href={project.demoUrl} className="project__link" target="_blank" rel="noreferrer">Demo</a>}
            {project.privateRepo ? <span className="project__link">{repositoryLabel}</span> : <a href={repositoryUrl} className="project__link" target="_blank" rel="noreferrer">{repositoryLabel}</a>}
        </div>
        <div className="project__compact-title"><h3>{project.title}</h3></div>
      </div>
      <div className="project__content project__content--editorial">
        <img src={assetUrl(project.image)} alt="" className="project__icon" loading="lazy" decoding="async" aria-hidden="true" />
        <h3 className="project__title">{displayTitle}</h3>
        <p className="project__kicker">{project.title.startsWith('Ivo') ? 'Windows AI desktop companion' : project.title.startsWith('UniDash') ? 'Infrastructure monitoring dashboard' : project.title.startsWith('Health') ? 'Tata Consultancy Services' : 'Full-stack e-commerce'}</p>
        <p className="project__description">{project.description}</p>
        <div className="project__tech">
          {project.technologies.map(technology => <span className="tech__tag" key={technology}>{technology}</span>)}
        </div>
        {project.privateRepo ? <span className="project__repo-link">{repositoryLabel}</span> : <a className="project__repo-link" href={repositoryUrl} target="_blank" rel="noreferrer">{repositoryLabel} ↗</a>}
      </div>
    </article>
  );
}

function Projects({ projects }) {
  const containerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;
    const update = () => {
      setCanScrollLeft(container.scrollLeft > 1);
      setCanScrollRight(container.scrollLeft < container.scrollWidth - container.clientWidth - 1);
    };
    update();
    container.addEventListener('scroll', update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(container);
    return () => {
      container.removeEventListener('scroll', update);
      observer.disconnect();
    };
  }, [projects.length]);

  const scroll = direction => containerRef.current?.scrollBy({
    left: direction * Math.max(containerRef.current.clientWidth * 0.8, 260),
    behavior: 'smooth'
  });

  return (
    <section className="projects section" id="projects">
      <div className="container">
        <h2 className="section__title">Projects</h2>
        <p className="section__subtitle">Check out some of my work</p>
        <div className="projects__wrapper">
          <button className={`projects__nav projects__nav-prev${canScrollLeft ? ' projects__nav--visible' : ''}`} type="button" aria-label="Previous projects" onClick={() => scroll(-1)}>
            <Icon name="left" className="projects__nav-icon" />
          </button>
          <div className="projects__container" id="projects-content" ref={containerRef}>
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} containerRef={containerRef} />
            ))}
          </div>
          <button className={`projects__nav projects__nav-next${canScrollRight ? ' projects__nav--visible' : ''}`} type="button" aria-label="Next projects" onClick={() => scroll(1)}>
            <Icon name="right" className="projects__nav-icon" />
          </button>
        </div>
      </div>
    </section>
  );
}

function Experience({ items }) {
  return (
    <section className="experience section" id="experience">
      <div className="container">
        <h2 className="section__title">Experience</h2>
        <p className="section__subtitle">My professional journey</p>
        <div className="timeline">
          {items.map(item => (
            <article className="timeline-item" key={item.id}>
              <div className="timeline-year">{item.duration}</div>
              <div className="timeline-content">
                <h4 className="experience__position">{item.position}</h4>
                <h3 className="experience__company">{item.company}</h3>
                <p className="experience__duration">{item.location}</p>
                <p className="experience__description">{item.description}</p>
                {item.achievements?.length > 0 && (
                  <ul className="experience__achievements">
                    {item.achievements.map(achievement => <li key={achievement}>{achievement}</li>)}
                  </ul>
                )}
              </div>
              <span className="timeline-dot" aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Research({ items }) {
  const featured = items[0];

  return (
    <section className="research section" id="research">
      <div className="container">
        <div className="research__intro">
          <h2 className="section__title section__title--left">Research</h2>
          <p className="section__subtitle section__subtitle--left">Research &amp; publications</p>
        </div>
        {featured && (
          <article className="research__feature">
            <div className="research__feature-meta"><span>{featured.year}</span><span>{featured.status}</span><span>{featured.category}</span></div>
            <div className="research__feature-grid">
              <div>
                <h3 className="research__title">{featured.title}</h3>
                <p className="research__description">{featured.description}</p>
                {featured.pdfUrl && <a href={featured.pdfUrl} className="btn btn--primary" target="_blank" rel="noreferrer">Read the paper ↗</a>}
              </div>
              <div className="research__result">
                <span className="research__result-value">98.86%</span>
                <span className="research__result-label">accuracy in suspicious-activity detection</span>
              </div>
            </div>
            <div className="research__feature-footer">
              <div><span className="research__footer-label">Focus</span><p>Fighting, running, gunshot, and camera-covering events.</p></div>
              <div><span className="research__footer-label">Methods</span><div className="research__tech-tags">{featured.technologies.map(technology => <span className="research__tech-tag" key={technology}>{technology}</span>)}</div></div>
            </div>
          </article>
        )}
      </div>
    </section>
  );
}

function Contact({ data }) {
  const githubUrl = `https://github.com/${data.personal.social.github}`;
  const linkedinUrl = `https://linkedin.com/in/${data.personal.social.linkedin}`;
  const mailUrl = typeof navigator !== 'undefined' && /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)
    ? 'mailto:mihir.sharma2001@gmail.com'
    : 'https://mail.google.com/mail/?view=cm&fs=1&to=mihir.sharma2001@gmail.com';
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = event => {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
  };

  return (
    <section className="contact section" id="contact">
      <div className="container">
        <div className="contact__container">
          <div className="contact__intro">
            <p className="section__eyebrow">Contact</p>
            <h2 className="contact__title">Get in touch</h2>
            <p className="contact__description">Have a project, a research idea, or a role in mind? Send a message and I&apos;ll reply soon.</p>
            <div className="contact__details">
              <a href={mailUrl} className="contact__detail" target={mailUrl.startsWith('http') ? '_blank' : undefined} rel={mailUrl.startsWith('http') ? 'noreferrer' : undefined}>
                <Icon name="mail" /><span><small>Email</small><strong>mihir.sharma2001@gmail.com</strong></span>
              </a>
              <a href={githubUrl} className="contact__detail" target="_blank" rel="noreferrer">
                <Icon name="github" /><span><small>GitHub</small><strong>github.com/{data.personal.social.github}</strong></span>
              </a>
              <a href={linkedinUrl} className="contact__detail" target="_blank" rel="noreferrer">
                <Icon name="linkedin" /><span><small>LinkedIn</small><strong>linkedin.com/in/{data.personal.social.linkedin}</strong></span>
              </a>
            </div>
          </div>
          <div className="contact__form-panel">
            <form className="contact__form" id="contact-form" onSubmit={handleSubmit}>
            <div className="form__group">
              <input className="form__input" id="contact-name" name="name" type="text" placeholder="Your name" required />
              <label className="form__label" htmlFor="contact-name">Name</label>
            </div>
            <div className="form__group">
              <input className="form__input" id="contact-email" name="email" type="email" placeholder="you@company.com" required />
              <label className="form__label" htmlFor="contact-email">Email</label>
            </div>
            <div className="form__group">
              <input className="form__input" id="contact-subject" name="subject" type="text" placeholder="What would you like to discuss?" required />
              <label className="form__label" htmlFor="contact-subject">Subject</label>
            </div>
            <div className="form__group">
              <textarea className="form__textarea" id="contact-message" name="message" placeholder="Write your message here..." required />
              <label className="form__label" htmlFor="contact-message">Message</label>
            </div>
            <button className="form__submit" type="submit">Send Message</button>
            {submitted && <p className="contact__status" role="status">Thanks — your message has been received.</p>}
            </form>
            <p className="contact__response-note">I usually reply within two days.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function App() {
  const path = window.location.pathname.replace(/\/$/, '') || '/';
  const activeSection = path === '/' ? '/' : `/${path.split('/')[1]}`;
  const page = {
    '/': <><Hero data={portfolio} /><About data={portfolio} /></>,
    '/projects': <><Projects projects={portfolio.projects} /><InteractivePortfolio data={portfolio} /></>,
    '/experience': <Experience items={portfolio.experience} />,
    '/research': <Research items={portfolio.research} />,
    '/contact': <Contact data={portfolio} />
  }[path] || <><Hero data={portfolio} /><About data={portfolio} /></>;

  useEffect(() => {
    const titles = {
      '/': 'About',
      '/projects': 'Projects',
      '/experience': 'Experience',
      '/research': 'Research',
      '/contact': 'Contact'
    };
    document.title = `${titles[path] || 'About'} | ${portfolio.personal.name}`;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = portfolio.personal.bio.replace(/\s+/g, ' ').trim();
  }, [path]);

  return (
    <>
      <Header activeSection={activeSection} />
      <main className={`main page--${path === '/' ? 'home' : path.slice(1)}`}>{page}</main>
      <footer className="footer">
        <div className="container"><p>&copy; {new Date().getFullYear()} {portfolio.personal.name}. All rights reserved.</p></div>
      </footer>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
