import { useState, useEffect, useRef, useCallback } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import '../styles/home.css'

function Carousel({ slides, autoInterval = 4000 }) {
  const [current, setCurrent] = useState(0)
  const total = slides.length
  const timerRef = useRef(null)

  const goTo = (i) => setCurrent(((i % total) + total) % total)

  const resetAuto = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current)
    timerRef.current = setInterval(() => setCurrent(c => (c + 1) % total), autoInterval)
  }, [total, autoInterval])

  useEffect(() => {
    resetAuto()
    return () => clearInterval(timerRef.current)
  }, [resetAuto])

  return (
    <div className="project-carousel">
      <div className="carousel-track" style={{ transform: `translateX(-${current * 100}%)` }}>
        {slides}
      </div>
      <div className="carousel-dots">
        {Array.from({ length: total }).map((_, i) => (
          <div key={i} className={`carousel-dot${i === current ? ' active' : ''}`}
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); goTo(i); resetAuto(); }} />
        ))}
      </div>
      <button className="carousel-nav prev" onClick={(e) => { e.preventDefault(); e.stopPropagation(); goTo(current - 1); resetAuto(); }}>‹</button>
      <button className="carousel-nav next" onClick={(e) => { e.preventDefault(); e.stopPropagation(); goTo(current + 1); resetAuto(); }}>›</button>
    </div>
  )
}

export default function HomePage() {
  const [earlierOpen, setEarlierOpen] = useState(false)
  const [pmVisualReady, setPmVisualReady] = useState(false)
  const [pmBubbles, setPmBubbles] = useState([])
  const revealRefs = useRef([])
  const pmVisualRef = useRef(null)
  const bubbleCounterRef = useRef(0)
  const lastBubbleAtRef = useRef(0)

  const registerReveal = useCallback((el) => {
    if (el && !revealRefs.current.includes(el)) revealRefs.current.push(el)
  }, [])

  // Scroll reveal — observe both .reveal refs AND all .reveal-stagger elements
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.08 })
    revealRefs.current.forEach(el => observer.observe(el))
    document.querySelectorAll('.reveal-stagger').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  // Scroll progress + nav shrink
  useEffect(() => {
    const handleScroll = () => {
      const prog = document.getElementById('scrollProgress')
      if (prog) {
        const h = document.documentElement.scrollHeight - window.innerHeight
        prog.style.width = (window.scrollY / h * 100) + '%'
      }
      const nav = document.querySelector('nav')
      if (nav) nav.style.padding = window.scrollY > 50 ? '0.8rem 2rem' : '1.2rem 2rem'
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const timer = window.setTimeout(() => setPmVisualReady(true), 180)
    return () => window.clearTimeout(timer)
  }, [])

  const handlePmMove = useCallback((e) => {
    const el = pmVisualRef.current
    if (!el) return

    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const rx = (x / rect.width) - 0.5
    const ry = (y / rect.height) - 0.5

    el.style.setProperty('--mx', `${x}px`)
    el.style.setProperty('--my', `${y}px`)
    el.style.setProperty('--tilt-x', `${(-ry * 10).toFixed(2)}deg`)
    el.style.setProperty('--tilt-y', `${(rx * 10).toFixed(2)}deg`)
    el.classList.add('is-hovered')

    const now = performance.now()
    if (now - lastBubbleAtRef.current > 90) {
      lastBubbleAtRef.current = now
      const id = bubbleCounterRef.current++
      const size = 12 + Math.random() * 20
      const drift = (Math.random() - 0.5) * 34
      const duration = 1400 + Math.random() * 800

      setPmBubbles((prev) => [...prev, { id, x, y, size, drift, duration }])

      window.setTimeout(() => {
        setPmBubbles((prev) => prev.filter((bubble) => bubble.id !== id))
      }, duration)
    }
  }, [])

  const handlePmLeave = useCallback(() => {
    const el = pmVisualRef.current
    if (!el) return

    el.style.setProperty('--mx', '50%')
    el.style.setProperty('--my', '50%')
    el.style.setProperty('--tilt-x', '0deg')
    el.style.setProperty('--tilt-y', '0deg')
    el.classList.remove('is-hovered')
  }, [])

  return (
    <>
      <div className="scroll-progress" id="scrollProgress"></div>
      <div className="bg-grid"></div>
      <Navbar page="home" />

      {/* Hero */}
      <section className="hero">
        <div className="hero-inner">
          <div className="hero-content">
            <div className="hero-heading">
              <h1>
                Hi, I'm<br />
                <span className="gradient-text">Nidhi Singhi</span>
              </h1>
              <div className="hero-heading-avatar">
                <img className="hero-avatar hero-avatar-inline" src="/images/nidhi-profile.png" alt="Nidhi Singhi" />
              </div>
            </div>
            <div className="hero-intro-row">
              <div className="hero-avatar-wrap hero-avatar-desktop">
                <img className="hero-avatar" src="/images/nidhi-profile.png" alt="Nidhi Singhi" />
              </div>
              <p>Product Manager from IIT Delhi with experience building 0→1 AI-powered products and scaling self-serve platforms; from user research and PRDs to sprint execution and GTM.</p>
            </div>
            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary">
                View My Work
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
              <a href="#contact" className="btn btn-outline">Get in Touch</a>
            </div>
            <div className="hero-stats">
              <div className="hero-stat">
                <div className="hero-stat-icon"><svg width="22" height="22" fill="none" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a4 4 0 0 0-8 0v2"/></svg></div>
                <h3>2+ years</h3>
                <p>Product experience</p>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-icon"><svg width="22" height="22" fill="none" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg></div>
                <h3>20+</h3>
                <p>Products shipped</p>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-icon"><svg width="22" height="22" fill="none" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg></div>
                <h3>1.5L+</h3>
                <p>Users impacted</p>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-icon"><svg width="22" height="22" fill="none" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></div>
                <h3>15+</h3>
                <p>Team members led</p>
              </div>
            </div>
          </div>
          <div
            ref={pmVisualRef}
            className={`hero-pm-visual${pmVisualReady ? ' pm-live' : ''}`}
            onMouseMove={handlePmMove}
            onMouseLeave={handlePmLeave}
          >
            <div className="pm-liquid-layer" aria-hidden="true">
              {pmBubbles.map((bubble) => (
                <span
                  key={bubble.id}
                  className="pm-bubble"
                  style={{
                    left: `${bubble.x}px`,
                    top: `${bubble.y}px`,
                    width: `${bubble.size}px`,
                    height: `${bubble.size}px`,
                    '--drift': `${bubble.drift}px`,
                    '--bubble-duration': `${bubble.duration}ms`
                  }}
                />
              ))}
            </div>
            <div className="pm-cube">
              <div className="pm-orbit o1"></div>
              <div className="pm-orbit o2"></div>
              <div className="pm-orbit o3"></div>
              <div className="pm-center">PM</div>
              <div className="pm-node n1" style={{ '--i': 0 }}><span className="pm-icon">📋</span> PRDs</div>
              <div className="pm-node n2" style={{ '--i': 1 }}><span className="pm-icon">🔍</span> User Research</div>
              <div className="pm-node n3" style={{ '--i': 2 }}><span className="pm-icon">🤖</span> AI / LLMs</div>
              <div className="pm-node n4" style={{ '--i': 3 }}><span className="pm-icon">📊</span> Analytics</div>
              <div className="pm-node n5" style={{ '--i': 4 }}><span className="pm-icon">🚀</span> GTM</div>
              <div className="pm-node n6" style={{ '--i': 5 }}><span className="pm-icon">🔄</span> Sprints</div>
              <div className="pm-node n7" style={{ '--i': 6 }}><span className="pm-icon">🎯</span> Strategy</div>
              <div className="pm-node n8" style={{ '--i': 7 }}><span className="pm-icon">🤝</span> Stakeholders</div>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="float-shape s1"></div>
          <div className="float-shape s2"></div>
          <div className="float-shape s3"></div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="reveal" ref={registerReveal}>
        <div className="about-grid">
          <div className="about-text">
            <div className="section-label">About Me</div>
            <div className="section-title">Bridging Business<br />Goals with Tech</div>
            <p>
              I'm a product manager who thrives at the intersection of AI, business strategy, and user experience.
              At Magicpin, I've led cross-functional teams of 15+ to ship monetization, onboarding, and support automation products;
              delivering revenue growth, cost reduction, and improved conversion.
            </p>
            <p>
              With a B.Tech from IIT Delhi and strong skills in product strategy, experimentation, and funnel analysis,
              I bring a unique ability to prototype with modern AI tools while keeping the user at the center of every decision.
              Strong in AI product development (LLMs, RAG, MCP, Agentic AI).
            </p>
          </div>
          <div className="about-highlights reveal-stagger">
            <div className="highlight-card">
              <div className="icon"><svg viewBox="0 0 24 24"><path d="M12 2a4 4 0 0 1 4 4v2a4 4 0 0 1-8 0V6a4 4 0 0 1 4-4z"/><path d="M5 12h2l1 8h8l1-8h2"/><path d="M9 22h6"/></svg></div>
              <h4>AI Products</h4>
              <p>LLMs, embeddings, vector search, RAG, Whisper</p>
            </div>
            <div className="highlight-card">
              <div className="icon"><svg viewBox="0 0 24 24"><path d="M3 3v18h18"/><path d="M7 16l4-8 4 4 5-9"/></svg></div>
              <h4>Growth Driven</h4>
              <p>Revenue growth, monetization, A/B testing</p>
            </div>
            <div className="highlight-card">
              <div className="icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg></div>
              <h4>User-First</h4>
              <p>UX research, wireframing, data-driven design</p>
            </div>
            <div className="highlight-card">
              <div className="icon"><svg viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><path d="M20 8v6M23 11h-6"/></svg></div>
              <h4>Cross-Functional</h4>
              <p>Led 15+ member teams across engineering & design</p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="reveal" ref={registerReveal}>
        <div className="section-label">Experience</div>
        <div className="section-title">Where I've Made Impact</div>
        <div className="section-subtitle">From AI-driven product launches to revenue optimization</div>

        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-header">
              <div>
                <h3>Magicpin</h3>
                <span className="role">Associate Product Manager</span>
                <span style={{color:'var(--text-muted)',fontSize:'0.8rem',marginLeft:'0.3rem'}}>· Gurgaon, India</span>
              </div>
              <span className="date">May 2024 - Present</span>
            </div>
            <ul className="timeline-bullets">
              <li><strong>Vera:</strong> Led a cross-functional team to build magicpin's <strong>first agentic AI</strong> product for Google Business Profile management; automating reviews, posts, photos & offers; identified merchant pain points through user research; driving <strong>2–3L/day</strong> in revenue with <strong>100–150 daily onboardings within the first 2 months</strong>.</li>
              <li><strong>DIY Merchant Onboarding:</strong> Identified onboarding drop-offs through funnel analysis; designed an LLM-based verification pipeline reducing <strong>onboarding TAT by 80%</strong> and improving <strong>funnel conversion by 40%</strong>. <em>(MVP)</em></li>
              <li><strong>Support Automation:</strong> Diagnosed high support costs from rule-based trees; built an AI chatbot powered by Whisper, RAG, and MCP workflows, reducing <strong>operational costs by 30%</strong> and improving CSAT scores.</li>
              <li><strong>Order Operations:</strong> Reduced order cancellations by <strong>50%</strong> by defining cancellation funnel metrics, identifying root causes through data analysis, and redesigning merchant relisting flows and delivery time windows.</li>
              <li><strong>Monetization:</strong> Built merchant-facing DIY monetization products from manual agent-led sales motions, including ads and Magic9, through user research, prototyping, and UX design; <strong>increased revenue by 10%</strong>. <em>(MVP)</em></li>
              <li><strong>MagicAI:</strong> Identified merchant pain points around menu gaps and pricing through user research; built an AI-powered recommendation engine using <strong>vector embeddings & cosine similarity</strong> to suggest trending items and optimal prices.</li>
              <li><strong>Merchant Dashboard:</strong> Built a self-serve analytics dashboard enabling merchants to track funnel metrics, understand user behavior, and take data-driven actions to improve conversion and retention.</li>
            </ul>
          </div>

          <div className="timeline-item">
            <div className="timeline-header">
              <div>
                <h3>Piramal Finance</h3>
                <span className="role">Business Intelligence Intern</span>
                <span style={{color:'var(--text-muted)',fontSize:'0.8rem',marginLeft:'0.3rem'}}>· Bangalore, India</span>
              </div>
              <span className="date">May - Jul 2023</span>
            </div>
            <ul className="timeline-bullets">
              <li><strong>GenAI Chatbot:</strong> Built an AI-powered internal query assistant over a 9M+ record dataset, combining NLP, Regex, and PySpark-based retrieval and optimized using rule-based filtering to deliver accurate responses.</li>
              <li><strong>Email Classifier:</strong> Deployed a real-time email classification system to automate customer query routing; collaborated with ML teams to reduce manual triage effort and improve response time for support teams.</li>
            </ul>
          </div>

          <div className="earlier-header">
            <div className="earlier-label">Earlier Experience</div>
            <button className={`earlier-toggle${earlierOpen ? ' expanded' : ''}`} onClick={() => setEarlierOpen(!earlierOpen)}>
              {earlierOpen ? 'Show Less ' : 'Show More '}
              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>
            </button>
          </div>

          <div className={`earlier-items${earlierOpen ? ' expanded' : ''}`}>
            <div className="timeline-item compact">
              <div className="timeline-header">
                <div><h3>Stoked Kombucha</h3><span className="role">Market Research Intern</span></div>
                <span className="date">Oct - Nov 2022</span>
              </div>
              <p className="timeline-desc">Conducted in-depth research on leading F&B brands across India and the US, focusing on market strategies, unique value propositions, and growth trajectories.</p>
              <div className="skill-tags"><span>Market Research</span><span>F&B Strategy</span><span>Python</span></div>
            </div>
            <div className="timeline-item compact">
              <div className="timeline-header">
                <div><h3>HELPY_MOTO</h3><span className="role">Data Analyst Intern</span></div>
                <span className="date">May - Jul 2022</span>
              </div>
              <p className="timeline-desc">Designed a Python-based system integrated with SQL queries for real-time mechanic availability. Built a structured database for mechanic shops across Delhi.</p>
              <div className="skill-tags"><span>Python</span><span>SQL</span><span>Java</span><span>Database Design</span></div>
            </div>
            <div className="timeline-item compact">
              <div className="timeline-header">
                <div><h3>IIT Delhi Endowment Management Foundation</h3><span className="role">Data Associate Intern</span></div>
                <span className="date">Dec 2021 - Mar 2022</span>
              </div>
              <p className="timeline-desc">Maintained and secured alumni endowment fund databases using coding and data manipulation. Updated records through Salesforce.</p>
              <div className="skill-tags"><span>SQL</span><span>Python</span><span>Salesforce</span></div>
            </div>
            <div className="timeline-item compact">
              <div className="timeline-header">
                <div><h3>Numerade</h3><span className="role">Educator (Part-time)</span></div>
                <span className="date">Jul - Dec 2021</span>
              </div>
              <p className="timeline-desc">Created online educational content making accessible and affordable education available to students from all backgrounds.</p>
              <div className="skill-tags"><span>Education</span><span>Content Creation</span></div>
            </div>
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="reveal" ref={registerReveal}>
        <div className="section-label">Education</div>
        <div className="section-title">Academic Foundation</div>
        <div className="education-card">
          <div className="edu-icon"><svg viewBox="0 0 24 24"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5"/></svg></div>
          <div className="edu-content">
            <div className="edu-header">
              <div><h3>IIT Delhi</h3><span className="role">Bachelor of Technology</span></div>
              <span className="date">Jul 2020 - Jun 2024</span>
            </div>
            <div className="edu-details">
              <div className="edu-stat"><strong>CGPA:</strong> 8.1 / 10</div>
              <div className="edu-stat"><strong>Activities:</strong> Events Coordinator (Textile Engg. Society), Inter-hostel Dance Champion (2021 & 2023)</div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="reveal" ref={registerReveal}>
        <div className="section-label">Featured Work</div>
        <div className="section-title">Products I've Built</div>
        <div className="section-subtitle">Deep dives into the AI-powered products driving real business outcomes</div>

        <div className="projects-grid reveal-stagger">
          {/* Vera Card */}
          <Link to="/vera" className="project-card" style={{textDecoration:'none',color:'inherit',cursor:'pointer'}}>
            <Carousel slides={[
              <div className="carousel-slide" key="v1">
                <div className="slide-visual accent-bg">
                  <svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
                </div>
                <div className="slide-content">
                  <div className="slide-label">0→1 Product</div>
                  <div className="slide-title">Agentic AI for <span>Google Business</span></div>
                  <div className="slide-desc">Doesn't suggest — it acts. Auto-manages reviews, posts, photos & offers.</div>
                </div>
              </div>,
              <div className="carousel-slide" key="v2">
                <div className="slide-visual">
                  <svg viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
                </div>
                <div className="slide-content">
                  <div className="slide-label">How It Works</div>
                  <div className="slide-title">Connect → Audit → <span>Act</span></div>
                  <div className="slide-desc">Vera audits your GBP, takes action autonomously, sends WhatsApp reports.</div>
                </div>
              </div>,
              <div className="carousel-slide" key="v3">
                <div className="slide-features">
                  <div className="slide-feat">
                    <div className="slide-feat-icon"><svg viewBox="0 0 24 24"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg></div>
                    <div className="slide-feat-text">Photo Enhancement<small>Auto-scan & upload</small></div>
                  </div>
                  <div className="slide-feat">
                    <div className="slide-feat-icon"><svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></div>
                    <div className="slide-feat-text">Review Replies<small>Instant, in your voice</small></div>
                  </div>
                  <div className="slide-feat">
                    <div className="slide-feat-icon"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg></div>
                    <div className="slide-feat-text">Post Scheduling<small>AI-crafted content</small></div>
                  </div>
                  <div className="slide-feat">
                    <div className="slide-feat-icon"><svg viewBox="0 0 24 24"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg></div>
                    <div className="slide-feat-text">Weekly Reports<small>Via WhatsApp</small></div>
                  </div>
                </div>
              </div>
            ]} />
            <div className="project-card-header">
              <h3>Vera - AI Online Presence Manager</h3>
              <p className="project-desc">Led cross-functional team to build magicpin's first agentic AI product for Google Business Profile management; automating reviews, posts, photos & offers.</p>
            </div>
            <div className="project-card-body">
              <div className="project-metrics">
                <div className="metric"><div className="value">₹4-5L</div><div className="label">Daily Revenue</div></div>
                <div className="metric"><div className="value">200+</div><div className="label">Daily Onboardings</div></div>
                <div className="metric"><div className="value">10+</div><div className="label">Feature Modules</div></div>
              </div>
              <div className="project-tags">
                <span className="project-tag">Agentic AI</span>
                <span className="project-tag">Google Business Profile</span>
                <span className="project-tag">0→1 Product</span>
              </div>
            </div>
          </Link>

          {/* DIY Onboarding Card */}
          <Link to="/diy-onboarding" className="project-card" style={{textDecoration:'none',color:'inherit',cursor:'pointer'}}>
            <Carousel slides={[
              <div className="carousel-slide" key="d1">
                <div className="slide-visual"><svg viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><path d="M20 8v6M23 11h-6"/></svg></div>
                <div className="slide-content">
                  <div className="slide-label">Problem</div>
                  <div className="slide-title">Manual Onboarding <span>Was Too Slow</span></div>
                  <div className="slide-desc">Drop-offs at every step. Merchants abandoning midway through verification.</div>
                </div>
              </div>,
              <div className="carousel-slide" key="d2">
                <div className="slide-visual accent-bg"><svg viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg></div>
                <div className="slide-content">
                  <div className="slide-label">Solution</div>
                  <div className="slide-title">Step-Aware <span>Self-Serve Flow</span></div>
                  <div className="slide-desc">Backend-driven onboarding with verification, service selection, review, and completion checks.</div>
                </div>
              </div>
            ]} />
            <div className="project-card-header">
              <h3>DIY Merchant Onboarding</h3>
              <p className="project-desc">Reworked merchant onboarding from a manual BPP process into a structured self-serve flow in Hodor with progress tracking, document verification, and operational readiness checks.</p>
            </div>
            <div className="project-card-body">
              <div className="project-metrics">
                <div className="metric"><div className="value">80%</div><div className="label">TAT Reduction</div></div>
                <div className="metric"><div className="value">40%</div><div className="label">Funnel Conversion</div></div>
              </div>
              <div className="project-tags">
                <span className="project-tag">LLM</span>
                <span className="project-tag">Funnel Analysis</span>
                <span className="project-tag">Verification Workflow</span>
              </div>
            </div>
          </Link>

          {/* Support Automation Card */}
          <Link to="/support-automation" className="project-card">
            <Carousel slides={[
              <div className="carousel-slide" key="s1">
                <div className="slide-visual"><svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></div>
                <div className="slide-content">
                  <div className="slide-label">Problem</div>
                  <div className="slide-title">Rule-Based Trees <span>Were Expensive</span></div>
                  <div className="slide-desc">High support costs, slow resolution with rigid decision trees.</div>
                </div>
              </div>,
              <div className="carousel-slide" key="s2">
                <div className="slide-visual accent-bg"><svg viewBox="0 0 24 24"><path d="M12 1a4 4 0 0 0-4 4v7a4 4 0 0 0 8 0V5a4 4 0 0 0-4-4z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/></svg></div>
                <div className="slide-content">
                  <div className="slide-label">Solution</div>
                  <div className="slide-title">AI Chatbot with <span>Whisper + RAG + MCP</span></div>
                  <div className="slide-desc">Voice-capable AI that resolves queries autonomously.</div>
                </div>
              </div>
            ]} />
            <div className="project-card-header">
              <h3>Support Automation</h3>
              <p className="project-desc">Diagnosed high support costs from rule-based trees; built an AI chatbot powered by Whisper, RAG, and MCP workflows, reducing operational costs and improving CSAT scores.</p>
            </div>
            <div className="project-card-body">
              <div className="project-metrics">
                <div className="metric"><div className="value">30%</div><div className="label">Cost Reduction</div></div>
                <div className="metric"><div className="value">Voice</div><div className="label">Enabled</div></div>
              </div>
              <div className="project-tags">
                <span className="project-tag">Whisper</span>
                <span className="project-tag">RAG</span>
                <span className="project-tag">MCP</span>
                <span className="project-tag">Voice AI</span>
              </div>
            </div>
          </Link>

          {/* Monetization Card */}
          <Link to="/ads-diy" className="project-card">
            <Carousel slides={[
              <div className="carousel-slide" key="m1">
                <div className="slide-visual"><svg viewBox="0 0 24 24"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg></div>
                <div className="slide-content">
                  <div className="slide-label">Transformation</div>
                  <div className="slide-title">Ads Buying → <span>Self-Serve Flow</span></div>
                  <div className="slide-desc">Daily budget, flexible payment, and clearer campaign control.</div>
                </div>
              </div>,
              <div className="carousel-slide" key="m2">
                <div className="slide-visual accent-bg"><svg viewBox="0 0 24 24"><path d="M3 3v18h18"/><path d="M7 16l4-8 4 4 5-9"/></svg></div>
                <div className="slide-content">
                  <div className="slide-label">Result</div>
                  <div className="slide-title"><span>+10% Revenue</span> Growth</div>
                  <div className="slide-desc">Simpler setup and lower merchant decision friction.</div>
                </div>
              </div>
            ]} />
            <div className="project-card-header">
              <h3>Ads DIY Product</h3>
              <p className="project-desc">Built a merchant-facing ads DIY product from a manual agent-led sales flow, enabling merchants to buy campaigns through daily budget planning, flexible upfront payment, and clearer subscription tracking.</p>
            </div>
            <div className="project-card-body">
              <div className="project-metrics">
                <div className="metric"><div className="value">+10%</div><div className="label">Revenue Growth</div></div>
                <div className="metric"><div className="value">DIY</div><div className="label">Ads Setup</div></div>
              </div>
              <div className="project-tags">
                <span className="project-tag">Ads</span>
                <span className="project-tag">Monetization</span>
                <span className="project-tag">UX Redesign</span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="reveal" ref={registerReveal}>
        <div className="section-label">Skills & Tools</div>
        <div className="section-title">My Toolkit</div>
        <div className="section-subtitle">The skills and tools I use to turn ideas into impactful products</div>

        <div className="skills-container">
          <div className="skill-category">
            <div className="skill-cat-header"><span className="skill-icon"><svg viewBox="0 0 24 24"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 1 4 12.9V17H8v-2.1A7 7 0 0 1 12 2z"/></svg></span><h3>Product Skills</h3></div>
            <div className="skill-pills">
              <span className="skill-pill featured">Product Strategy & Roadmap</span>
              <span className="skill-pill featured">PRD Writing</span>
              <span className="skill-pill">Wireframing</span>
              <span className="skill-pill">Sprint Planning</span>
              <span className="skill-pill">Stakeholder Management</span>
              <span className="skill-pill">User Research & UX Thinking</span>
              <span className="skill-pill">GTM Planning</span>
              <span className="skill-pill featured">Funnel Analysis</span>
              <span className="skill-pill">A/B Testing</span>
              <span className="skill-pill">RCA</span>
            </div>
          </div>
          <div className="skill-category">
            <div className="skill-cat-header"><span className="skill-icon"><svg viewBox="0 0 24 24"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg></span><h3>AI & Tech</h3></div>
            <div className="skill-pills">
              <span className="skill-pill featured">Agentic AI</span>
              <span className="skill-pill featured">RAG</span>
              <span className="skill-pill featured">MCP</span>
              <span className="skill-pill">LLMs</span>
              <span className="skill-pill">Vector Embeddings</span>
              <span className="skill-pill">SQL (MySQL, BigQuery)</span>
              <span className="skill-pill">Python</span>
              <span className="skill-pill">AWS</span>
            </div>
          </div>
          <div className="skill-category">
            <div className="skill-cat-header"><span className="skill-icon"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg></span><h3>Design & Product Tools</h3></div>
            <div className="skill-pills">
              <span className="skill-pill featured">JIRA</span>
              <span className="skill-pill featured">Figma</span>
              <span className="skill-pill">Figma Make</span>
              <span className="skill-pill">Claude Code</span>
              <span className="skill-pill">Codex</span>
              <span className="skill-pill">Notion</span>
              <span className="skill-pill">Miro</span>
            </div>
          </div>
          <div className="skill-category">
            <div className="skill-cat-header"><span className="skill-icon"><svg viewBox="0 0 24 24"><path d="M3 3v18h18"/><path d="M7 16l4-8 4 4 5-9"/></svg></span><h3>Data & Analytics Tools</h3></div>
            <div className="skill-pills">
              <span className="skill-pill featured">Mixpanel</span>
              <span className="skill-pill">Google Analytics</span>
              <span className="skill-pill">Tableau</span>
              <span className="skill-pill">Power BI</span>
              <span className="skill-pill">Excel</span>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section id="achievements" className="reveal" ref={registerReveal}>
        <div className="section-label">Achievements</div>
        <div className="section-title">Beyond the Product</div>
        <div className="section-subtitle">Highlights from academics, leadership, and life</div>

        <div className="achievements-grid reveal-stagger">
          <div className="achievement-card">
            <div className="achievement-icon"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg></div>
            <div><h4>Events Coordinator</h4><p>Textile Engineering Society, IIT Delhi — managed 200+ member team events & workshops</p></div>
          </div>
          <div className="achievement-card">
            <div className="achievement-icon"><svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg></div>
            <div><h4>NGO Volunteer</h4><p>Taught 50+ underprivileged students weekly, building curriculum and mentoring over months</p></div>
          </div>
          <div className="achievement-card">
            <div className="achievement-icon"><svg viewBox="0 0 24 24"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5C7 4 7 7 7 7"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5C17 4 17 7 17 7"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg></div>
            <div><h4>1st in City, AIR 1073</h4><p>Technothlon by IIT Guwahati (2019) — among 60,000+ participants</p></div>
          </div>
          <div className="achievement-card">
            <div className="achievement-icon"><svg viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg></div>
            <div><h4>Top 0.1% Nationwide</h4><p>CBSE Merit Certificate for 95% aggregate in Class 12</p></div>
          </div>
          <div className="achievement-card">
            <div className="achievement-icon"><svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg></div>
            <div><h4>Top 1% in State</h4><p>Medhavi Protsahan Yojna Scholarship for Perfect 10 CGPA in CBSE Class 10</p></div>
          </div>
          <div className="achievement-card">
            <div className="achievement-icon"><svg viewBox="0 0 24 24"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg></div>
            <div><h4>2x Dance Champion</h4><p>IIT Delhi Inter-hostel Group Dance (2021 & 2023) — performed for 1,000+ audience</p></div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="contact-section reveal" ref={registerReveal}>
        <div className="section-label" style={{justifyContent:'center'}}>Get in Touch</div>
        <div className="section-title">Let's Build<br /><span style={{background:'var(--gradient)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent'}}>Something Great</span></div>
        <div className="section-subtitle" style={{margin:'0 auto 3rem',maxWidth:'500px'}}>
          I'm always excited to discuss product ideas, AI innovation, or potential collaborations.
        </div>
        <div className="contact-links">
          <a href="/Nidhi_Singhi_Resume.pdf" download className="contact-link" style={{background:'rgba(91,76,219,0.08)',borderColor:'rgba(91,76,219,0.2)'}}>
            <div className="link-icon" style={{background:'rgba(124,92,252,0.1)'}}><svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg></div>
            Download CV
          </a>
          <a href="mailto:singhinidhi9@gmail.com" className="contact-link">
            <div className="link-icon" style={{background:'rgba(124,92,252,0.1)'}}><svg viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg></div>
            singhinidhi9@gmail.com
          </a>
          <a href="https://linkedin.com/in/ns0326" target="_blank" rel="noopener noreferrer" className="contact-link">
            <div className="link-icon" style={{background:'rgba(124,92,252,0.1)'}}><svg viewBox="0 0 24 24"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg></div>
            LinkedIn
          </a>
        </div>
      </section>

      <footer>
        <p>&copy; 2026 Nidhi Singhi. Crafted with care.</p>
      </footer>
    </>
  )
}
