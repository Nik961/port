import { useEffect, useRef, useCallback, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import '../styles/ads.css'

const strategyCards = [
  {
    title: 'Lead with daily budget, not total spend',
    desc: 'The first decision was redesigned around what a merchant can comfortably spend per day. That made the product feel more controllable than starting with one large total amount.'
  },
  {
    title: 'Turn setup into a clear cost-building flow',
    desc: 'Duration selection and auto-calculated totals made pricing easier to understand. Instead of asking merchants to do mental math, the UI translated daily spend into a clear campaign commitment.'
  },
  {
    title: 'Reduce payment friction with flexible upfront commitment',
    desc: 'Merchants could choose how much to pay upfront while the remaining amount was recovered gradually from wallet balance. That lowered the barrier to starting an ads campaign.'
  },
  {
    title: 'Make post-purchase visibility part of the product',
    desc: 'Ads history was redesigned to show financial metrics, recovery progress, performance, and subscription controls, so merchants could manage campaigns after purchase instead of losing visibility.'
  }
]

const designPrinciples = [
  {
    label: 'Decision Principle',
    value: 'Frame the ads decision around daily affordability, not one intimidating total amount.'
  },
  {
    label: 'Trust Principle',
    value: 'Show the financial model clearly: total, upfront paid, recovered, pending, and auto-renew state.'
  },
  {
    label: 'Behavior Principle',
    value: 'Merchants need to understand campaign performance and subscription state after purchase, not just at setup.'
  },
  {
    label: 'Experience Principle',
    value: 'Ad buying should feel configurable and reversible, not like a sales-led black box.'
  }
]

const designAreas = [
  {
    title: 'The setup flow needed to feel less intimidating',
    body: 'Moving the primary input from total amount to daily budget changed the psychological entry point of the product. Merchants could think in smaller, more familiar spending terms before seeing the final campaign total.'
  },
  {
    title: 'Payment flexibility had to feel transparent, not hidden',
    body: 'The redesigned flow surfaces upfront payment choices, total amount, and daily recovery logic clearly so the merchant understands both commitment and cash flow impact before activating the campaign.'
  },
  {
    title: 'Campaign history had to become a management surface',
    body: 'Ads history was redesigned to show financial metrics, recovery progress, auto-renew state, end-subscription controls, and performance data in one place so merchants could manage campaigns instead of just viewing them.'
  }
]

const impactCards = [
  {
    value: '+12%',
    title: 'Revenue growth',
    desc: 'Making ads easier to understand and buy improved monetization performance.'
  },
  {
    value: 'Shared',
    title: 'Merchant and sales-led onboarding flow',
    desc: 'The same product journey became easy enough for both merchants and the sales team to use for ads onboarding.'
  },
  {
    value: '60%',
    title: 'Lower onboarding TAT',
    desc: 'A clearer product flow reduced the time needed to get merchants started on ads campaigns.'
  },
  {
    value: 'Clearer',
    title: 'Decision and tracking experience',
    desc: 'Budgeting, recovery, performance, and subscription visibility were brought into one simpler product journey.'
  }
]

export default function AdsPage() {
  const [sidebarVisible, setSidebarVisible] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const sectionRefs = useRef({})
  const revealRefs = useRef([])

  const registerReveal = useCallback((el) => {
    if (el && !revealRefs.current.includes(el)) revealRefs.current.push(el)
  }, [])

  const registerSection = useCallback((id) => (el) => {
    if (el) sectionRefs.current[id] = el
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('visible')
        })
      },
      { threshold: 0.08 }
    )

    revealRefs.current.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setSidebarVisible(window.scrollY > 560)

      let current = ''
      const sectionIds = ['cs-problem', 'cs-solution', 'cs-design', 'cs-outcomes', 'cs-contribution']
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

  const sidebarLinks = [
    { id: 'cs-problem', label: 'Problem' },
    { id: 'cs-solution', label: 'Solution' },
    { id: 'cs-design', label: 'Design' },
    { id: 'cs-outcomes', label: 'Outcomes' },
    { id: 'cs-contribution', label: 'Contribution' }
  ]

  return (
    <div className="ads-page">
      <Navbar page="ads-diy" />

      <div className="wrap">
        <div className={`sidebar-nav${sidebarVisible ? ' visible' : ''}`}>
          <span className="read-time">6 min read</span>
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

        <div className="hero">
          <div className="hero-copy">
            <div className="hero-tag">Case Study</div>
            <h1>Building merchant ads into a <em>clearer self-serve buying journey</em></h1>
            <p className="lead">
              How I turned ads from a manually sold offering into a real merchant-facing product so
              merchants could understand budget, commit with less payment friction, and manage campaigns
              more confidently without depending on an agent to sell and operate the experience for them.
            </p>
            <div className="meta-bar">
              <div className="meta-item"><label>Company</label><span>Magicpin</span></div>
              <div className="meta-item"><label>Role</label><span>Product Manager</span></div>
              <div className="meta-item"><label>Focus</label><span>Ads DIY product</span></div>
              <div className="meta-item"><label>Scope</label><span>Ads creation and subscription management</span></div>
            </div>
          </div>
        </div>

        <div className="section reveal" id="cs-problem" ref={(el) => { registerReveal(el); registerSection('cs-problem')(el) }}>
          <div className="section-tag">The Problem</div>
          <h2>Ads existed as a manual sales motion, but not as a real merchant product</h2>
          <p className="desc">
            Merchants could be sold ads through agents, but there was no proper DIY product for them to buy,
            understand, and manage directly. That meant the product had to be created from scratch while also
            solving the key friction points that would block adoption: intimidating pricing decisions, rigid
            upfront commitment, and weak visibility after purchase.
          </p>
        </div>

        <div className="section reveal" id="cs-solution" ref={(el) => { registerReveal(el); registerSection('cs-solution')(el) }}>
          <div className="section-tag">The Solution</div>
          <h2>The product was built around merchant decision-making, not sales-led ad setup</h2>
          <p className="desc">
            The product response was to build a merchant-facing ads journey that feels understandable from the
            first step. Instead of leading with a large total amount and rigid payment structure, the flow starts
            from daily budget, makes total cost legible, introduces flexible upfront payment, and gives merchants
            better visibility into performance and subscription control after purchase.
          </p>

          <div className="step-grid">
            {strategyCards.map((item, index) => (
              <div className="step-card" key={item.title}>
                <div className="step-num">0{index + 1}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="section reveal" id="cs-design" ref={(el) => { registerReveal(el); registerSection('cs-design')(el) }}>
          <div className="section-tag">Design Decisions</div>
          <h2>The product had to make ads feel easier to evaluate, easier to buy, and easier to manage</h2>
          <p className="desc">
            Ads adoption is as much a UX problem as it is a monetization problem. The key job here was to reduce
            decision friction without weakening the financial model behind the product. That meant making budget,
            payment, recovery, performance, and subscription state all feel legible inside one merchant journey.
          </p>

          <div className="implementation-grid">
            {designPrinciples.map((item) => (
              <div className="impl-card" key={item.label}>
                <label>{item.label}</label>
                <span>{item.value}</span>
              </div>
            ))}
          </div>

          <div className="validation-grid">
            {designAreas.map((item) => (
              <div className="validation-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>

          <div className="ads-showcase">
            <div className="ads-screen">
              <img
                src="/images/ads2.png"
                alt="Ads DIY creation flow with daily budget, duration, benefits, and flexible upfront payment"
              />
            </div>
            <div className="ads-screen">
              <img
                src="/images/ads1.png"
                alt="Ads subscription management view showing active plan, auto-renew, and history"
              />
            </div>
          </div>
        </div>

        <div className="section reveal" id="cs-outcomes" ref={(el) => { registerReveal(el); registerSection('cs-outcomes')(el) }}>
          <div className="section-tag">Outcome</div>
          <h2>The result was a merchant-facing ads product with clearer control and stronger adoption potential</h2>
          <p className="desc">
            The result was not just a cleaner UI. It was a productization shift: ads became something merchants
            could buy and manage directly. Instead of relying on an agent-led motion and confronting merchants with
            a large upfront decision, the product now supports a more confident self-serve purchase and management loop.
          </p>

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

        <div className="section reveal" id="cs-contribution" ref={(el) => { registerReveal(el); registerSection('cs-contribution')(el) }}>
          <div className="section-tag">My Contribution</div>
          <h2>What I did as the product manager</h2>

          <div className="icon-cards" style={{ gridTemplateColumns: '1fr', gap: '2rem' }}>
            <div className="icon-card">
              <div className="icon-box">
                <svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 17A2.5 2.5 0 0 0 4 14.5V5a2 2 0 0 1 2-2h14v14"/><path d="M8 7h8"/><path d="M8 11h6"/></svg>
              </div>
              <div>
                <h4>Problem framing and merchant research</h4>
                <p>Defined the opportunity to turn ads from an agent-sold offering into a merchant-facing product, and framed the adoption problem around affordability, confidence, and post-purchase control.</p>
              </div>
            </div>
            <div className="icon-card">
              <div className="icon-box">
                <svg viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 8v6"/><path d="M23 11h-6"/></svg>
              </div>
              <div>
                <h4>Flow and monetization redesign</h4>
                <p>Defined the core ads setup logic around daily budget, duration-led total calculation, flexible upfront payment, and daily recovery so the new DIY product could feel simpler without losing monetization rigor.</p>
              </div>
            </div>
            <div className="icon-card">
              <div className="icon-box">
                <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>
              </div>
              <div>
                <h4>History and subscription management experience</h4>
                <p>Shaped the post-purchase experience to include financial tracking, recovery visibility, performance metrics, auto-renew state, and subscription controls so merchants could manage campaigns with more trust.</p>
              </div>
            </div>
          </div>
        </div>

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
