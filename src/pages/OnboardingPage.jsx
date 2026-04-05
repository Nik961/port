import { useState, useEffect, useRef, useCallback } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import '../styles/onboarding.css'

const prdFlows = [
  {
    title: 'Standard DIY',
    segment: 'Organic and local merchants',
    verification: 'OTP verification',
    note: 'Self-serve onboarding for merchants logging in with phone and continuing pending steps.'
  },
  {
    title: 'Assisted Onboarding',
    segment: 'Fine dine, nightlife, premium merchants',
    verification: 'One-tap verification link',
    note: 'Agent-assisted form filling with a lighter merchant verification handoff.'
  },
  {
    title: 'Bulk Onboarding',
    segment: 'Chain outlets and multi-location brands',
    verification: 'One-tap verification link',
    note: 'Bulk MID creation and centralized document upload for multi-store setups.'
  }
]

const implementedSteps = [
  {
    title: 'Store Setup',
    desc: 'Store setup becomes the foundation of the journey: collect core business details, verify phone numbers early, and make operational readiness visible through catalog, images, timings, and app-install checks.'
  },
  {
    title: 'Ownership',
    desc: 'Ownership combines explicit compliance paths with AI-led document verification. Submitted documents are checked immediately, merchants see what is correct or missing on the spot, and ownership matching reduces fraud risk while cutting manual back-and-forth across the verification team, agents, and merchants.'
  },
  {
    title: 'Service Selection',
    desc: 'Service selection is where onboarding shifts from verification to business configuration. The flow surfaces commercials, constrains invalid combinations, and asks merchants to confirm what they are actually signing up for.'
  },
  {
    title: 'Review',
    desc: 'Before final activation, the flow creates a deliberate checkpoint: verify the details, confirm intent through a signed email link, and only then trigger the downstream setup actions.'
  }
]

const orchestrationPoints = [
  'A single static form would have broken down quickly because onboarding is rarely completed in one sitting. The flow remembers progress and lets merchants resume without friction.',
  'The journey is stateful rather than presentation-driven, so the product always knows which decision the merchant needs to make next.',
  'Completed steps remain editable, because correction loops are part of real onboarding behavior and should not feel like failure.',
  'The sticky sidebar turns the flow into a visible journey across Profile, Ownership, Service Selection, Review, and Wrap Up instead of a black-box application.'
]

const verificationAreas = [
  {
    title: 'Make progress visible and editable',
    points: 'The live journey uses a persistent progress sidebar with explicit stage labels, current-state cues, and edit access to completed steps. That matters because onboarding is rarely linear. Merchants need to resume, correct details, and move forward without feeling like they are restarting the entire process.'
  },
  {
    title: 'Turn compliance into explicit states',
    points: 'The ownership step combines GST or PAN, food-only FSSAI, bank or UPI, and supporting documents with AI document verification. Instead of waiting for repeated manual checks, merchants get immediate feedback on whether documents are correct, what is missing, and whether ownership details match, reducing fraud risk, manual error, and back-and-forth with the verification team.'
  },
  {
    title: 'Turn readiness into action-oriented guidance',
    points: 'The wrap-up experience does not just say a merchant is incomplete. It breaks readiness into actionable items like catalog count, image coverage, timings, and merchant app install, then links each gap to the exact place where it can be fixed. That reduces support dependency and makes the next step obvious.'
  }
]

const decisionPrinciples = [
  {
    label: 'Design Principle',
    value: 'Show merchants where they are, what is pending, and what happens next.'
  },
  {
    label: 'Trust Principle',
    value: 'Ask for verification in smaller checkpoints instead of hiding it inside one big compliance step.'
  },
  {
    label: 'Behavior Principle',
    value: 'Assume interruptions, corrections, and retries are normal parts of onboarding.'
  },
  {
    label: 'Success Principle',
    value: 'Define completion by merchant readiness, not by form submission.'
  }
]

const impactCards = [
  {
    value: '80%',
    title: 'Faster onboarding turnaround',
    desc: 'Reduced onboarding TAT by moving merchants into a clearer self-serve flow.'
  },
  {
    value: '40%',
    title: 'Higher funnel conversion',
    desc: 'Improved progression across the onboarding funnel by reducing friction and ambiguity.'
  },
  {
    value: '60%',
    title: 'Less manual effort',
    desc: 'Reduced dependency on agents and verification teams by making guidance and feedback part of the product.'
  },
  {
    value: 'Better',
    title: 'Merchant and agent experience',
    desc: 'Clearer status, faster corrections, and fewer back-and-forth loops made the journey easier for both sides.'
  }
]

export default function OnboardingPage() {
  const [sidebarVisible, setSidebarVisible] = useState(false)
  const [activeSection, setActiveSection] = useState('')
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
      const sectionIds = ['cs-problem', 'cs-framing', 'cs-solution', 'cs-flow', 'cs-validation', 'cs-outcomes', 'cs-contribution']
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
    { id: 'cs-framing', label: 'Framing' },
    { id: 'cs-solution', label: 'Strategy' },
    { id: 'cs-flow', label: 'Execution' },
    { id: 'cs-validation', label: 'Decisions' },
    { id: 'cs-outcomes', label: 'Outcomes' },
    { id: 'cs-contribution', label: 'Contribution' }
  ]

  return (
    <div className="onboarding-page">
      <Navbar page="onboarding" />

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
            <h1>Redesigning merchant onboarding into a <em>clearer self-serve journey</em> for scale</h1>
            <p className="lead">
              How I reconstructed a support-heavy onboarding process into a productized journey where merchants
              can track progress, complete verification with clearer feedback, recover from errors without
              restarting, and move toward operational readiness through explicit next steps instead of manual
              handholding.
            </p>
            <div className="meta-bar">
              <div className="meta-item"><label>Company</label><span>Magicpin</span></div>
              <div className="meta-item"><label>Role</label><span>Product Manager</span></div>
              <div className="meta-item"><label>Focus</label><span>Merchant onboarding redesign</span></div>
              <div className="meta-item"><label>Scope</label><span>Self-serve merchant journey</span></div>
            </div>
          </div>
        </div>

        <div className="section reveal" id="cs-problem" ref={(el) => { registerReveal(el); registerSection('cs-problem')(el) }}>
          <div className="section-tag">The Problem</div>
          <h2>What was actually broken in the onboarding journey</h2>
          <p className="desc">
            The core issue was not simply that the old onboarding process was manual. It was that every important
            moment in the journey depended on an agent: collecting documents, filling details, validating
            consent, and pushing the merchant to the next stage. That created delay, introduced human error,
            and left merchants with very little clarity on where they stood.
          </p>

          <div className="stats-row">
            <div className="stat-card">
              <div className="num">3</div>
              <div className="lbl">distinct onboarding modes identified up front</div>
              <div className="src">Standard, Assisted, Bulk</div>
            </div>
            <div className="stat-card">
              <div className="num">5</div>
              <div className="lbl">core operational failures shaping the redesign</div>
              <div className="src">Speed, error risk, scale, transparency, cost</div>
            </div>
            <div className="stat-card">
              <div className="num">0</div>
              <div className="lbl">tolerance for hidden onboarding status</div>
              <div className="src">Visibility had to become part of the product, not support work</div>
            </div>
          </div>
        </div>

        <div className="section reveal" id="cs-framing" ref={(el) => { registerReveal(el); registerSection('cs-framing')(el) }}>
          <div className="section-tag">Framing</div>
          <h2>Onboarding needed multiple journeys, not one generic flow</h2>
          <p className="desc">
            A single “merchant” flow would have been too blunt. The problem was split
            into standard DIY, assisted onboarding, and bulk onboarding. That framing
            matters because different merchant segments require different levels of handholding, verification,
            and operational complexity.
          </p>

          <div className="flow-grid">
            {prdFlows.map((flow) => (
              <div className="flow-card" key={flow.title}>
                <div className="flow-head">
                  <span>{flow.title}</span>
                  <small>{flow.verification}</small>
                </div>
                <h3>{flow.segment}</h3>
                <p>{flow.note}</p>
              </div>
            ))}
          </div>

          <div className="callout">
            <strong>Key shift:</strong> the goal was not to create unrelated onboarding flows, but to make one
            onboarding process adapt to different merchant needs. The core journey stayed consistent, while the
            level of guidance, verification, and operational handling changed based on the type of merchant.
          </div>
        </div>

        <div className="section reveal" id="cs-solution" ref={(el) => { registerReveal(el); registerSection('cs-solution')(el) }}>
          <div className="section-tag">Product Strategy</div>
          <h2>The onboarding problem became a sequence of decisions, not a wall of inputs</h2>
          <p className="desc">
            Instead of a long form, the journey is broken into stages that answer different merchant questions
            in sequence: who are you, can we verify ownership,
            which services do you want, are these details correct, and are you actually ready to go live?
          </p>

          <div className="step-grid">
            {implementedSteps.map((step, index) => (
              <div className="step-card" key={step.title}>
                <div className="step-num">0{index + 1}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="section reveal" id="cs-flow" ref={(el) => { registerReveal(el); registerSection('cs-flow')(el) }}>
          <div className="section-tag">Execution</div>
          <h2>How that thinking translated into the actual flow</h2>

          <div className="notes-card">
            {orchestrationPoints.map((item) => (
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
        </div>

        <div className="section reveal" id="cs-validation" ref={(el) => { registerReveal(el); registerSection('cs-validation')(el) }}>
          <div className="section-tag">Design Decisions</div>
          <h2>The hardest part was designing trust and recovery into the journey</h2>
          <p className="desc">
            What makes onboarding fragile is not form entry, but uncertainty: merchants do not know what
            failed, why it failed, or what they should do next. The product response was to break verification
            into explicit states and make the next action obvious at each step.
          </p>

          <div className="validation-grid">
            {verificationAreas.map((item) => (
              <div className="validation-card" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.points}</p>
              </div>
            ))}
          </div>

          <div className="design-mockups">
            <img
              src="/images/Group 1.png"
              alt="DIY onboarding laptop and mobile design mockup"
              className="design-mockup-image"
            />
          </div>
        </div>

        <div className="section reveal" id="cs-outcomes" ref={(el) => { registerReveal(el); registerSection('cs-outcomes')(el) }}>
          <div className="section-tag">Outcome</div>
          <h2>The outcome was a clearer, more scalable onboarding model</h2>
          <p className="desc">
            The result is not just a new interface. It is a different onboarding model: one where progress is
            visible, verification is decomposed into understandable checkpoints, corrections do not require
            restarting from scratch, and completion is defined by operational readiness instead of form submission.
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
                <h4>Problem framing and journey design</h4>
                <p>Defined the self-serve onboarding strategy, broke the flow into clear product stages, and shaped the journey around visibility, trust, and merchant readiness instead of form completion.</p>
              </div>
            </div>
            <div className="icon-card">
              <div className="icon-box">
                <svg viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 8v6"/><path d="M23 11h-6"/></svg>
              </div>
              <div>
                <h4>Cross-functional execution</h4>
                <p>Worked across business, operations, design, and engineering to turn a support-heavy onboarding process into a productized flow with explicit checkpoints, verification logic, and recovery paths.</p>
              </div>
            </div>
            <div className="icon-card">
              <div className="icon-box">
                <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>
              </div>
              <div>
                <h4>Verification and readiness experience</h4>
                <p>Designed the ownership-verification approach, readiness checks, and correction loops so merchants received clearer feedback sooner and agents spent less time manually pushing cases forward.</p>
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
