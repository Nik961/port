import { useState, useEffect, useRef, useCallback } from 'react'
import { Link } from 'react-router-dom'
import LottieModule from 'lottie-react'
const Lottie = LottieModule.default || LottieModule
import Navbar from '../components/Navbar'
import '../styles/vera.css'

const pieData = {
  incomplete: {
    pct: '66%',
    label: 'Incomplete profiles',
    desc: 'No description set, fewer than 5 photos, unanswered reviews, missing business hours and category tags.',
    pos: 'pos-right'
  },
  complete: {
    pct: '34%',
    label: 'Reasonably complete',
    desc: 'Basic info is set (name, address, phone) but profiles are not optimized for search or AI discovery.',
    pos: 'pos-left'
  }
}

const impactCards = [
  {
    direction: 'up',
    value: '₹2-3L/day',
    title: 'Revenue impact in the first phase',
    desc: 'Vera started driving meaningful daily revenue early in the launch.'
  },
  {
    direction: 'up',
    value: '100-150',
    title: 'Daily onboardings in first 2 months',
    desc: 'The product reached strong early adoption with consistent merchant sign-ups.'
  },
  {
    direction: 'up',
    value: '90%+',
    title: 'Profile completeness after optimization',
    desc: 'Vera moved merchant profiles beyond basic setup into search-ready optimization.'
  },
  {
    direction: 'up',
    value: '100%',
    title: 'Reply rate target for subscribed merchants',
    desc: 'The product was designed to make review response coverage effectively complete.'
  },
  {
    direction: 'up',
    value: '100+',
    title: 'Leads generated every day',
    desc: 'Google presence and offer distribution were designed to turn discovery into daily lead flow.'
  },
  {
    direction: 'up',
    value: '30%',
    title: 'SEO score optimization',
    desc: 'Profile optimization improved how merchants were positioned for search and discovery.'
  }
]

export default function VeraPage() {
  const [activeSegment, setActiveSegment] = useState(null)
  const [sidebarVisible, setSidebarVisible] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const [lottieData, setLottieData] = useState(null)

  useEffect(() => {
    fetch('/Vera_futur_new.json')
      .then(res => res.json())
      .then(data => setLottieData(data))
      .catch(() => {})
  }, [])

  const sectionRefs = useRef({})
  const revealRefs = useRef([])

  const registerReveal = useCallback((el) => {
    if (el && !revealRefs.current.includes(el)) {
      revealRefs.current.push(el)
    }
  }, [])

  const registerSection = useCallback((id) => (el) => {
    if (el) sectionRefs.current[id] = el
  }, [])

  // Scroll reveal observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add('visible')
        })
      },
      { threshold: 0.08 }
    )
    revealRefs.current.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  // Sidebar visibility + active section tracking
  useEffect(() => {
    const handleScroll = () => {
      setSidebarVisible(window.scrollY > 600)

      let current = ''
      const sectionIds = ['cs-problem', 'cs-research', 'cs-solution', 'cs-experiment', 'cs-design', 'cs-growth', 'cs-outcomes', 'cs-contribution']
      sectionIds.forEach((id) => {
        const el = sectionRefs.current[id]
        if (el && window.scrollY >= el.offsetTop - 200) {
          current = id
        }
      })
      setActiveSection(current)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id) => {
    const el = sectionRefs.current[id]
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const showSegment = (key) => setActiveSegment(key)
  const hideSegment = () => setActiveSegment(null)

  const sidebarLinks = [
    { id: 'cs-problem', label: 'Problem' },
    { id: 'cs-research', label: 'Research' },
    { id: 'cs-solution', label: 'Solution' },
    { id: 'cs-experiment', label: 'Experiment' },
    { id: 'cs-design', label: 'Design' },
    { id: 'cs-growth', label: 'Growth' },
    { id: 'cs-outcomes', label: 'Outcomes' },
    { id: 'cs-contribution', label: 'My Role' }
  ]

  return (
    <div className="vera-page">
      <Navbar page="vera" />

      <div className="wrap">
        {/* SIDEBAR NAV */}
        <div className={`sidebar-nav${sidebarVisible ? ' visible' : ''}`}>
          <span className="read-time">8 min read</span>
          {sidebarLinks.map((link) => (
            <a
              key={link.id}
              className={activeSection === link.id ? 'active' : ''}
              onClick={() => scrollToSection(link.id)}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* HERO */}
        <div className="hero">
          <div className="hero-content">
            <div className="hero-text">
              <div className="hero-tag">Case Study</div>
              <h1>Building Vera: an <em>agentic AI marketing agent</em> for local merchants</h1>
              <p className="lead">
                How I conceptualized and led a 0-to-1 product where merchants instruct their personal AI agent once --
                and it autonomously manages their entire Google presence, replies to reviews, enhances and posts photos,
                and reports performance. A fully autonomous AI marketing agent they never have to tell twice.
              </p>
            </div>
            <div className="hero-lottie-wrap">
              {lottieData && (
                <Lottie
                  animationData={lottieData}
                  loop
                  autoplay
                  style={{ width: '100%', maxWidth: 420 }}
                />
              )}
            </div>
          </div>
          <div className="meta-bar">
            <div className="meta-item"><label>Role</label><span>Product Manager</span></div>
            <div className="meta-item"><label>Company</label><span>Magicpin</span></div>
            <div className="meta-item"><label>Timeline</label><span>Feb 2026</span></div>
            <div className="meta-item"><label>Teams</label><span>5 engineering teams</span></div>
            <div className="meta-item"><label>Type</label><span>0 to 1 Product</span></div>
          </div>
        </div>

        {/* PROBLEM */}
        <div className="section reveal" id="cs-problem" ref={(el) => { registerReveal(el); registerSection('cs-problem')(el) }}>
          <div className="section-tag">The Problem</div>
          <h2>Local merchants are invisible in AI-powered discovery</h2>
          <p className="desc">
            In 2026, customers don't just Google "best restaurant near me" — they ask <strong>ChatGPT, Gemini, and Perplexity</strong> for recommendations.
            Discovery is fragmenting across AI search, Google Maps, Instagram, and voice assistants. Local merchants can't keep up — their profiles are incomplete,
            reviews go unanswered, and they have zero presence on AI platforms. <strong>Existing tools like SingleInterface or Famepilot are manual dashboards
            built for enterprise brands</strong> — none offer autonomous, agentic AI that works on behalf of the merchant.
          </p>

          <div className="stats-row">
            <div className="stat-card">
              <div className="num">58%</div>
              <div className="lbl">of consumers use AI tools for local discovery</div>
              <div className="src">BrightLocal / SOCi 2025</div>
            </div>
            <div className="stat-card">
              <div className="num">7x</div>
              <div className="lbl">more clicks for optimized profiles</div>
              <div className="src">Google Business Profile data</div>
            </div>
            <div className="stat-card">
              <div className="num">0</div>
              <div className="lbl">agentic AI tools exist for SMB merchants</div>
              <div className="src">Market gap — all tools are manual dashboards</div>
            </div>
          </div>

          {/* PIE CHART */}
          <div className="chart-section">
            <div className="pie-container">
              <svg className="pie-svg" viewBox="0 0 260 260">
                <circle
                  className={`pie-segment${activeSegment === 'incomplete' ? ' active' : ''}`}
                  cx="130" cy="130" r="90"
                  fill="none" stroke="#7c5cfc" strokeWidth="50"
                  strokeDasharray="373 193" strokeDashoffset="0"
                  onMouseEnter={() => showSegment('incomplete')}
                  onMouseLeave={hideSegment}
                  onClick={() => showSegment('incomplete')}
                />
                <circle
                  className={`pie-segment${activeSegment === 'complete' ? ' active' : ''}`}
                  cx="130" cy="130" r="90"
                  fill="none" stroke="rgba(124,92,252,0.25)" strokeWidth="50"
                  strokeDasharray="193 373" strokeDashoffset="-373"
                  onMouseEnter={() => showSegment('complete')}
                  onMouseLeave={hideSegment}
                  onClick={() => showSegment('complete')}
                />
              </svg>
              <div className="pie-center">
                <div className="big">66%</div>
                <div className="small">profiles incomplete</div>
              </div>
              {activeSegment && (
                <div className={`pie-tooltip show ${pieData[activeSegment].pos}`}>
                  <div className="pt-label">{pieData[activeSegment].label}</div>
                  <div className="pt-val">{pieData[activeSegment].pct}</div>
                  <div className="pt-desc">{pieData[activeSegment].desc}</div>
                </div>
              )}
            </div>
            <div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.8rem' }}>The profile completeness gap</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: '1.2rem' }}>
                Our research found that 2 out of 3 local merchant profiles on Google are incomplete --
                missing descriptions, photos, business hours, and category tags that drive discoverability.
              </p>
              <div className="chart-legend">
                <div
                  className={`legend-item${activeSegment === 'incomplete' ? ' active' : ''}`}
                  onMouseEnter={() => showSegment('incomplete')}
                  onMouseLeave={hideSegment}
                >
                  <div className="legend-dot primary"></div>
                  <div className="legend-text">
                    <div className="lt-label">Incomplete profiles</div>
                    <div className="lt-desc">No description, &lt;5 photos, unanswered reviews</div>
                  </div>
                </div>
                <div
                  className={`legend-item${activeSegment === 'complete' ? ' active' : ''}`}
                  onMouseEnter={() => showSegment('complete')}
                  onMouseLeave={hideSegment}
                >
                  <div className="legend-dot secondary"></div>
                  <div className="legend-text">
                    <div className="lt-label">Reasonably complete</div>
                    <div className="lt-desc">Basic info set but not optimized for search</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="callout">
            <strong>The core insight:</strong> Merchants don't lack the desire to be found online. They lack the time,
            tools, and expertise. What if they could just tell an AI agent how they want things done once --
            and it takes care of everything from there?
          </div>
        </div>

        {/* RESEARCH METHODS */}
        <div className="section reveal" id="cs-research" ref={(el) => { registerReveal(el); registerSection('cs-research')(el) }}>
          <div className="section-tag">Research</div>
          <h2>Digging deeper: problem identification methods</h2>

          <div className="icon-cards">
            <div className="icon-card">
              <div className="icon-box">
                <svg viewBox="0 0 24 24"><path d="M3 3v18h18"/><path d="M7 16l4-8 4 4 5-9"/></svg>
              </div>
              <div>
                <h4>Quantitative data</h4>
                <p>Analyzed Google Business Profile data across 10,000+ magicpin merchants to identify completeness gaps and ranking correlations</p>
              </div>
            </div>
            <div className="icon-card">
              <div className="icon-box">
                <svg viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              </div>
              <div>
                <h4>Merchant calling</h4>
                <p>Called 50+ merchants directly to understand their awareness of Google presence and willingness to pay for management</p>
              </div>
            </div>
            <div className="icon-card">
              <div className="icon-box">
                <svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 10h.01M12 10h.01M16 10h.01"/></svg>
              </div>
              <div>
                <h4>Competitor analysis</h4>
                <p>Mapped the competitive landscape: SingleInterface, Famepilot, freelancers -- identified the gap in the individual merchant segment</p>
              </div>
            </div>
            <div className="icon-card">
              <div className="icon-box">
                <svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
              </div>
              <div>
                <h4>Google data study</h4>
                <p>Studied BrightLocal and Google research on how profile completeness, photos, and review replies impact local search ranking</p>
              </div>
            </div>
          </div>
        </div>

        {/* SOLUTION */}
        <div className="section reveal" id="cs-solution" ref={(el) => { registerReveal(el); registerSection('cs-solution')(el) }}>
          <div className="section-tag">The Solution</div>
          <h2>Instruct once. Vera handles everything from there.</h2>
          <p className="desc">
            <strong>Vera</strong> is a personal agentic AI marketing agent for merchants. They instruct it once on their
            preferences -- tone of voice, posting schedule, review style -- and Vera autonomously handles everything:
            Google Business Profile, review replies, photo posting, performance tracking. No repeated instructions needed.
          </p>
        </div>

        <div className="section reveal" id="cs-experiment" ref={(el) => { registerReveal(el); registerSection('cs-experiment')(el) }}>
          <div className="section-tag">Experimentation</div>
          <h2>Testing when to ask for GBP access</h2>
          <p className="desc">
            A key onboarding decision was when merchants should be asked to grant Google Business Profile access.
            Asking too early risks drop-off before value is clear. Asking too late risks adding friction after
            purchase intent is already created. To understand that tradeoff, two onboarding variants were tested.
          </p>

          <div className="ab-grid">
            <div className="ab-card">
              <div className="ab-tag">Variant A</div>
              <h3>GBP access before payment</h3>
              <p>
                Merchants first connected their Google Business Profile, saw the audit and opportunity areas,
                and only then moved into pricing and payment.
              </p>
            </div>

            <div className="ab-card">
              <div className="ab-tag">Variant B</div>
              <h3>GBP access after payment</h3>
              <p>
                Merchants saw pricing earlier, committed through payment first, and granted Google Business
                Profile access later in the onboarding journey.
              </p>
            </div>
          </div>

          <div className="callout">
            <strong>What was being tested:</strong> whether value demonstration should come before commitment,
            or whether commitment should come first and account connection follow after.
          </div>
        </div>

        {/* DIFFERENTIATION */}
        <div className="section reveal" id="cs-differentiation" ref={registerReveal}>
          <div className="section-tag">Differentiation</div>
          <h2>Three things no competitor in India does today</h2>

          <div className="diff-cards">
            <div className="diff-card">
              <div className="icon-box">
                <svg viewBox="0 0 24 24"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>
              </div>
              <div>
                <div className="diff-num">01 — Agentic AI</div>
                <h3>Instruct once. Vera does everything from there.</h3>
                <p>Competitors require merchants to learn complex dashboards and take action every time. Vera is a fully autonomous AI agent -- merchants set their preferences once through a simple chat, and the agent handles everything on its own going forward. Their personal AI marketing agent, always working.</p>
              </div>
            </div>
            <div className="diff-card">
              <div className="icon-box">
                <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/><path d="M8 11h6M11 8v6"/></svg>
              </div>
              <div>
                <div className="diff-num">02 — AI SEO</div>
                <h3>Active optimization, not just data syncing</h3>
                <p>Most platforms just sync data. Vera's AI writes SEO-optimized descriptions, selects categories, generates Google Posts with trending keywords, and keeps profile completeness at 90%+.</p>
              </div>
            </div>
            <div className="diff-card">
              <div className="icon-box">
                <svg viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><path d="M20 8v6M23 11h-6"/></svg>
              </div>
              <div>
                <div className="diff-num">03 — Free leads</div>
                <h3>Google searches become tracked leads on the portal</h3>
                <p>Vera creates Google Posts with magicpin deeplinks. Customer searches, sees the offer, taps the link, registers as a lead -- delivered to the merchant's portal at zero cost.</p>
              </div>
            </div>
          </div>
        </div>

        {/* LEAD GEN FUNNEL */}
        <div className="section reveal" id="cs-growth" ref={(el) => { registerReveal(el); registerSection('cs-growth')(el) }}>
          <div className="section-tag">Growth Engine</div>
          <h2>Free leads: Google search to merchant portal</h2>
          <p className="desc">Unique to Vera — no competitor offers this. Vera creates Google Posts with magicpin deeplinks, turning organic search traffic into zero-cost leads.</p>

          <div className="funnel-steps">
            <div className="f-step"><div className="f-num">1</div><div className="f-title">Google Post</div><div className="f-desc">Vera posts offer on GBP with magicpin link</div></div>
            <div className="f-step"><div className="f-num">2</div><div className="f-title">Customer Clicks</div><div className="f-desc">Finds offer via "best restaurant near me"</div></div>
            <div className="f-step"><div className="f-num">3</div><div className="f-title">Merchant Page</div><div className="f-desc">Lands on magicpin with menu, reviews, photos</div></div>
            <div className="f-step"><div className="f-num">4</div><div className="f-title">Book & Save</div><div className="f-desc">Chat asks party size, date, preferences</div></div>
            <div className="f-step"><div className="f-num">5</div><div className="f-title">Lead Delivered</div><div className="f-desc">Full lead on portal. Zero acquisition cost.</div></div>
          </div>
        </div>

        {/* APP MOCKUP */}
        <div className="section reveal" id="cs-design" ref={(el) => { registerReveal(el); registerSection('cs-design')(el) }}>
          <div className="section-tag">Product Design</div>
          <h2>The Vera app experience</h2>
          <p className="desc">Vera is a mobile-first conversational AI app. Merchants chat with their AI agent, which autonomously manages reviews, offers, leads, and performance — with a chat input bar always accessible, including voice commands.</p>

          <div className="app-mockup-wrap">
            <img src="/images/vera-home-new.png" alt="Vera Home Screen" className="phone-img phone-left" />
            <img src="/images/vera-analytics-new.png" alt="Vera Chat Screen" className="phone-img phone-center" />
            <img src="/images/vera-chat-new.png" alt="Vera Analytics Screen" className="phone-img phone-right" />
          </div>
        </div>

        {/* JOURNEY */}
        <div className="section reveal" id="cs-journey" ref={registerReveal}>
          <div className="section-tag">User Journey</div>
          <h2>From first contact to active subscriber</h2>
          <p className="desc">I designed onboarding to require near-zero effort. Vera demonstrates value before asking for payment.</p>

          <div className="funnel-steps" style={{ gridTemplateColumns: 'repeat(6, 1fr)' }}>
            <div className="f-step"><div className="f-num">1</div><div className="f-title">Outreach</div><div className="f-desc">Personalized message with Google stats vs competitors</div></div>
            <div className="f-step"><div className="f-num">2</div><div className="f-title">Preview</div><div className="f-desc">Shows unreplied reviews, gaps</div></div>
            <div className="f-step"><div className="f-num">3</div><div className="f-title">Free Demo</div><div className="f-desc">Replies to one review for free</div></div>
            <div className="f-step"><div className="f-num">4</div><div className="f-title">Rs 9 Trial</div><div className="f-desc">Low-barrier UPI payment</div></div>
            <div className="f-step"><div className="f-num">5</div><div className="f-title">Optimized</div><div className="f-desc">AI fills profile to 85%+</div></div>
            <div className="f-step"><div className="f-num">6</div><div className="f-title">Plan Starts</div><div className="f-desc">Monthly auto-renewal</div></div>
          </div>
        </div>

        {/* METRICS */}
        <div className="section reveal" id="cs-outcomes" ref={(el) => { registerReveal(el); registerSection('cs-outcomes')(el) }}>
          <div className="section-tag">Target Outcomes</div>
          <h2>Success metrics I defined</h2>
          <table className="m-table">
            <thead>
              <tr><th>Metric</th><th>Target</th></tr>
            </thead>
            <tbody>
              <tr><td>Trial-to-paid conversion</td><td><strong>70%</strong></td></tr>
              <tr><td>Review reply rate (subscribed)</td><td><strong>100%</strong></td></tr>
              <tr><td>Profile completeness improvement</td><td><strong>35% to 85%+</strong></td></tr>
              <tr><td>Profile views increase per merchant</td><td><strong>30%+ month-over-month</strong></td></tr>
              <tr><td>Monthly churn rate</td><td><strong>Less than 10%</strong></td></tr>
            </tbody>
          </table>
        </div>

        <div className="section reveal" ref={registerReveal}>
          <h2>Overall impact</h2>

          <div className="impact-grid">
            {impactCards.map((item) => (
              <div className="impact-card" key={item.title}>
                <div className="impact-value">{item.value}</div>
                <div className="impact-title">{item.title}</div>
                <div className="impact-desc">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* MY ROLE */}
        <div className="section reveal" id="cs-contribution" ref={(el) => { registerReveal(el); registerSection('cs-contribution')(el) }}>
          <div className="section-tag">My Contribution</div>
          <h2>What I did as the product manager</h2>

          <div className="icon-cards" style={{ gridTemplateColumns: '1fr', gap: '2rem' }}>
            <div className="icon-card">
              <div className="icon-box">
                <svg viewBox="0 0 24 24"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
              </div>
              <div>
                <h4>Market research and product vision</h4>
                <p>Identified the gap between enterprise solutions (Rs 5-20 lakh/year) and freelancers. Defined the agentic AI approach — merchants instruct once, agent acts autonomously. Created the full PRD with competitive analysis, pricing, and GTM plan.</p>
              </div>
            </div>
            <div className="icon-card">
              <div className="icon-box">
                <svg viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><path d="M20 8v6M23 11h-6"/></svg>
              </div>
              <div>
                <h4>Cross-team coordination across 5 teams</h4>
                <p>Coordinated engineering across wallet, merchant-backend, botops, new-merchant-portal, and merchant-portal-api. Managed 27 Jira tickets across 3 project boards (OAP, MEXP, HL).</p>
              </div>
            </div>
            <div className="icon-card">
              <div className="icon-box">
                <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>
              </div>
              <div>
                <h4>End-to-end product design</h4>
                <p>Designed the merchant journey from sales outreach to subscription renewal. Created conversational AI flows, dashboard wireframes, review reply tone guidelines, and the lead generation funnel.</p>
              </div>
            </div>
          </div>
        </div>

        {/* FOOTER */}
        <div className="cs-footer reveal" ref={registerReveal}>
          <h2>Interested in more projects?</h2>
          <p>Check out other products I've built at Magicpin</p>
          <Link to="/#projects" className="btn-primary">
            View All Projects
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </Link>
        </div>
      </div>
    </div>
  )
}
