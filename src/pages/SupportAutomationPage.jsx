import { useEffect, useRef, useCallback, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import '../styles/support.css'

const legacyStats = [
  {
    value: '3',
    title: 'levels deep in the original support tree',
    source: 'Category → sub-category → issue'
  },
  {
    value: '7',
    title: 'support categories had to be navigated manually',
    source: 'Payments, store visibility, timing, packages, and more'
  },
  {
    value: '24',
    title: 'issue branches existed before a merchant got help',
    source: 'Rigid scripted paths made resolution expensive'
  }
]

const iterationCards = [
  {
    title: 'Rule-based support tree',
    label: 'Iteration 1',
    body: 'The first layer of automation was a nested issue tree with predefined resolutions, SLAs, and escalation paths. It worked for repetitive FAQs, but broke down as soon as the merchant problem fell outside the script.'
  },
  {
    title: 'Scripted support chat',
    label: 'Iteration 2',
    body: 'The next step added guided support conversations for cases like package removal and monetisation disputes. This improved handling, but the logic was still brittle because every branch had to be hard-coded in advance.'
  },
  {
    title: 'Proactive ticketing for high-value delists',
    label: 'Iteration 3',
    body: 'A later workflow auto-created support tickets when valuable merchants stayed delisted beyond 48 hours. That reduced silence and GMV leakage, but it was still a workflow trigger, not a full support system.'
  }
]

const finalSystem = [
  {
    title: 'Conversation routing instead of one generic bot',
    desc: 'Support stopped being one assistant trying to answer everything. Queries are first classified, then routed to the right domain so the experience starts from relevance instead of generic fallback.'
  },
  {
    title: 'Specialist agents for real merchant problems',
    desc: 'The final support layer breaks work across specialist domains like wallet, business, orders, monetisation, store, catalog, profile, onboarding, and winback instead of forcing every issue through the same decision tree.'
  },
  {
    title: 'Tool-grounded answers and actions',
    desc: 'The system is designed to fetch data first, act through tools when a workflow is supported, and only then answer the merchant. That makes support more reliable than free-text bots that improvise.'
  },
  {
    title: 'Voice as part of the same support layer',
    desc: 'Support was not designed only for typing. The final experience also supports voice-first interaction, including concise spoken responses and Hindi-English usage patterns for merchant conversations.'
  }
]

const executionNotes = [
  'The support challenge was not just answering questions faster. It was deciding when the system should explain, when it should take action, and when it should escalate with context.',
  'A multi-agent structure made that possible: one layer routes intent, the next layer specializes by domain, and the final response stays tied to actual merchant data and tool output.',
  'The architecture also keeps support separate from sales-style conversations, which matters because trust collapses when merchants feel they are being upsold inside a help thread.',
  'Escalation remained part of the design. When a case cannot be resolved confidently, the workflow creates a tracked handoff instead of pretending the AI has solved it.'
]

const decisionPrinciples = [
  {
    label: 'Reliability Principle',
    value: 'Support should answer from tools and merchant data, not from plausible-sounding guesses.'
  },
  {
    label: 'Routing Principle',
    value: 'Different issue types need different specialists, not one overloaded support flow.'
  },
  {
    label: 'Trust Principle',
    value: 'Confidence, escalation, and action boundaries should be visible in the system design.'
  },
  {
    label: 'Experience Principle',
    value: 'Voice and chat should feel like one support layer, not disconnected channels.'
  }
]

const designAreas = [
  {
    title: 'Support had to feel guided, not tree-driven',
    body: 'The final experience is designed around resolution intent rather than menu navigation. Instead of pushing merchants through multiple levels of categories, the system interprets the request and moves the conversation into the right support surface faster.'
  },
  {
    title: 'The interface needed safe automation boundaries',
    body: 'High-risk support topics like pricing, payouts, compliance, or retention cannot be handled with open-ended text generation. The design response was a tool-led support system with specialist boundaries, structured actions, and explicit escalation paths.'
  },
  {
    title: 'Merchant support had to work in voice as well as chat',
    body: 'A large part of merchant support happens in conversational language, not clean typed commands. That is why the final system includes voice handling, concise spoken summaries, and bilingual response formatting instead of treating voice as an afterthought.'
  }
]

const impactCards = [
  {
    value: '30%',
    title: 'Lower operational support cost',
    desc: 'Replacing rigid scripted handling with a more autonomous support layer reduced the cost of resolution.'
  },
  {
    value: 'Voice',
    title: 'Support became voice-enabled',
    desc: 'The final system supports spoken, concise responses instead of limiting support to typed chat only.'
  },
  {
    value: '60%',
    title: 'Lower average resolution time',
    desc: 'Routing issues into the right specialist flow reduced the time it took to move merchants toward resolution.'
  },
  {
    value: '75%',
    title: 'Higher CSAT score',
    desc: 'Merchant satisfaction improved materially as support became faster, clearer, and less dependent on repeated back-and-forth.'
  }
]

export default function SupportAutomationPage() {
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
      const sectionIds = ['cs-problem', 'cs-iterations', 'cs-solution', 'cs-system', 'cs-design', 'cs-outcomes', 'cs-contribution']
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
    { id: 'cs-iterations', label: 'Iterations' },
    { id: 'cs-solution', label: 'Solution' },
    { id: 'cs-system', label: 'System' },
    { id: 'cs-design', label: 'Design' },
    { id: 'cs-outcomes', label: 'Outcomes' },
    { id: 'cs-contribution', label: 'Contribution' }
  ]

  return (
    <div className="support-page">
      <Navbar page="support-automation" />

      <div className="wrap">
        <div className={`sidebar-nav${sidebarVisible ? ' visible' : ''}`}>
          <span className="read-time">7 min read</span>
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
            <h1>Turning merchant support into an <em>agentic AI resolution layer</em></h1>
            <p className="lead">
              How I took a support journey that was buried inside rigid trees, scripted chat flows, and
              delayed escalations, then restructured it into an agentic AI support system that can route,
              retrieve, respond, escalate, and even support voice-led merchant conversations.
            </p>
            <div className="meta-bar">
              <div className="meta-item"><label>Company</label><span>Magicpin</span></div>
              <div className="meta-item"><label>Role</label><span>Product Manager</span></div>
              <div className="meta-item"><label>Focus</label><span>Merchant support automation</span></div>
              <div className="meta-item"><label>Scope</label><span>Agentic support system</span></div>
            </div>
          </div>
        </div>

        <div className="section reveal" id="cs-problem" ref={(el) => { registerReveal(el); registerSection('cs-problem')(el) }}>
          <div className="section-tag">The Problem</div>
          <h2>Merchant support had become expensive because every path was predefined</h2>
          <p className="desc">
            The original support model depended on rigid decision trees, scripted issue handling, and too many
            manual escalations. That made support operationally expensive and slow to adapt. The deeper problem
            was structural: merchant issues are messy, contextual, and domain-specific, while the support system
            was designed like a static menu.
          </p>

          <div className="stats-row">
            {legacyStats.map((item) => (
              <div className="stat-card" key={item.title}>
                <div className="num">{item.value}</div>
                <div className="lbl">{item.title}</div>
                <div className="src">{item.source}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="section reveal" id="cs-iterations" ref={(el) => { registerReveal(el); registerSection('cs-iterations')(el) }}>
          <div className="section-tag">Iterations</div>
          <h2>The system evolved through several automation layers before it became truly agentic</h2>
          <p className="desc">
            Support did not jump directly from manual handling to an AI agent. It moved through multiple
            iterations that each solved one part of the problem, but also exposed the limits of rigid logic.
          </p>

          <div className="flow-grid">
            {iterationCards.map((item) => (
              <div className="flow-card" key={item.title}>
                <div className="flow-head">
                  <span>{item.label}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>

          <div className="callout">
            <strong>Final shift:</strong> the goal stopped being “automate more branches” and became “design a
            support layer that can understand intent, call the right workflow, stay within safe action boundaries,
            and escalate with context when certainty is low.”
          </div>
        </div>

        <div className="section reveal" id="cs-solution" ref={(el) => { registerReveal(el); registerSection('cs-solution')(el) }}>
          <div className="section-tag">The Solution</div>
          <h2>Support was redesigned as an agentic system, not a smarter FAQ bot</h2>
          <p className="desc">
            The final product direction was an AI support layer that combines conversation routing, specialist
            agents, tool-connected resolution, proactive ticketing, and voice support. Instead of forcing every
            merchant into the same support path, the system adapts resolution based on issue type, confidence, and
            the actions available for that domain.
          </p>

          <div className="step-grid">
            {finalSystem.map((item, index) => (
              <div className="step-card" key={item.title}>
                <div className="step-num">0{index + 1}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="section reveal" id="cs-system" ref={(el) => { registerReveal(el); registerSection('cs-system')(el) }}>
          <div className="section-tag">Behind The System</div>
          <h2>What made the final support layer feel more reliable than scripted automation</h2>

          <div className="notes-card">
            {executionNotes.map((item) => (
              <div className="note-row" key={item}>
                <div className="note-dot"></div>
                <p>{item}</p>
              </div>
            ))}
          </div>

          <div className="implementation-grid">
            {decisionPrinciples.map((item) => (
              <div className="impl-card" key={item.label}>
                <label>{item.label}</label>
                <span>{item.value}</span>
              </div>
            ))}
          </div>

          <div className="system-architecture">
            <img
              src="/images/Support_flow.png"
              alt="Support agent architecture showing the head support agent, specialist agents, and action layers"
              className="system-architecture-image"
            />
          </div>
        </div>

        <div className="section reveal" id="cs-design" ref={(el) => { registerReveal(el); registerSection('cs-design')(el) }}>
          <div className="section-tag">Design Decisions</div>
          <h2>The support experience had to feel intelligent without feeling unsafe</h2>
          <p className="desc">
            The hardest design challenge was balancing autonomy with trust. Merchant support involves money,
            visibility, onboarding status, service configuration, and business-critical actions. The design
            response was not to make the bot sound more human, but to make the system safer, clearer, and more
            action-oriented.
          </p>

          <div className="validation-grid">
            {designAreas.map((item) => (
              <div className="validation-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="section reveal" id="cs-outcomes" ref={(el) => { registerReveal(el); registerSection('cs-outcomes')(el) }}>
          <div className="section-tag">Outcome</div>
          <h2>The result was a support model that could resolve more without scaling headcount linearly</h2>
          <p className="desc">
            The final outcome was not just faster chat handling. It was a broader shift from brittle rule-based
            support into a system that can classify, retrieve, act, escalate, and proactively intervene when
            valuable merchants need help.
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
                <h4>Problem framing and iteration strategy</h4>
                <p>Shaped the support roadmap from nested rule trees and guided workflows into a broader agentic support direction, making sure each iteration taught us something about resolution quality, cost, and trust.</p>
              </div>
            </div>
            <div className="icon-card">
              <div className="icon-box">
                <svg viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 8v6"/><path d="M23 11h-6"/></svg>
              </div>
              <div>
                <h4>Agent roles, SOPs, and prompt design</h4>
                <p>Defined the role of each AI agent, the boundaries between support workflows, and the compliance-sensitive SOPs and prompts needed to keep responses safe, reliable, and domain-specific instead of generic.</p>
              </div>
            </div>
            <div className="icon-card">
              <div className="icon-box">
                <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>
              </div>
              <div>
                <h4>Cross-functional execution and trust model</h4>
                <p>Worked across support, operations, engineering, and AI workflows to define how routing, specialist agents, tool access, escalation, proactive ticketing, and voice-ready support should work together as one product.</p>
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
