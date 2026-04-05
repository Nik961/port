import React, { useState, useEffect, useRef, useCallback } from 'react';

const TOTAL_PANELS = 7;
const inter = 'Inter, sans-serif';

/* ═══════════════════════════════════════════════════════
   Panel text data (hardcoded English)
   ═══════════════════════════════════════════════════════ */
const panelData = [
  { titleBold: 'Replies', titleRest: ' to Your Reviews', desc: 'Vera monitors your Google reviews 24/7, drafts contextual replies, and posts them in minutes. You just approve.', kpi: '100% reply rate' },
  { titleBold: 'Talk to', titleRest: ' Vera in Voice', desc: "No typing, no menus, no learning curve. Just tell Vera what you need \u2014 in your voice, in your language \u2014 and it's done.", kpi: '12+ languages supported' },
  { titleBold: 'Enhances', titleRest: ' Your Photos', desc: 'Send a raw photo on WhatsApp. Vera enhances lighting, sharpness, and color \u2014 then posts it to Google with an SEO caption.', kpi: 'AI-enhanced in seconds' },
  { titleBold: 'Improves', titleRest: ' Your Profile', desc: 'Vera claims, verifies, and optimizes your Google Business Profile \u2014 description, categories, hours, and attributes automatically.', kpi: '40% more profile views' },
  { titleBold: 'Captures', titleRest: ' Every Lead', desc: 'Turn Google searches into tracked customer leads. Vera responds instantly, captures details, and routes hot leads to you.', kpi: '<2 min response time' },
  { titleBold: 'Improves Rank', titleRest: ' on AI Search', desc: 'Vera rewrites your profile to rank higher on Google, ChatGPT, Gemini, and Perplexity \u2014 so customers find you first.', kpi: 'Weekly auto-reports' },
  { titleBold: 'Answers', titleRest: ' Customers 24/7', desc: "Vera becomes your virtual store manager \u2014 answering questions on Google, WhatsApp, and calls. Smart escalation only when needed.", kpi: '8 sec avg response' },
];

/* ═══════════════════════════════════════════════════════
   SVG Icon Components (shared across visuals)
   ═══════════════════════════════════════════════════════ */
const iconSize = 18;

function InstagramIcon() {
  return (
    <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
      <defs>
        <radialGradient id="ig-grad" cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="5%" stopColor="#fdf497" />
          <stop offset="45%" stopColor="#fd5949" />
          <stop offset="60%" stopColor="#d6249f" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect width="24" height="24" rx="6" fill="url(#ig-grad)" />
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="#fff" strokeWidth="2" />
      <circle cx="12" cy="12" r="4.5" fill="none" stroke="#fff" strokeWidth="2" />
      <circle cx="17.5" cy="6.5" r="1.5" fill="#fff" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
      <rect width="24" height="24" rx="6" fill="#1877F2" />
      <path d="M16.5 12.5h-2.5v7h-3v-7h-2v-2.5h2V8.5c0-2 1.2-3.5 3.5-3.5h2v2.5h-1.5c-.6 0-1 .4-1 1V10h2.5l-.5 2.5z" fill="#fff" />
    </svg>
  );
}

function GoogleIconSmall() {
  return (
    <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
      <rect width="24" height="24" rx="6" fill="#fff" stroke="#e0e0e0" strokeWidth="1" />
      <path d="M12.24 10.285V14.4h6.458c-.47 2.04-2.476 3.6-5.058 3.6-3.048 0-5.52-2.46-5.52-5.5s2.472-5.5 5.52-5.5c1.368 0 2.616.492 3.588 1.3l2.844-2.844C18.348 3.852 15.672 2.9 12.64 2.9c-5.064 0-9.16 4.08-9.16 9.1s4.096 9.1 9.16 9.1c5.004 0 8.4-3.54 8.4-8.52 0-.66-.072-1.2-.168-1.72H12.24z" fill="#4285F4" />
    </svg>
  );
}

function GoogleMapsIcon() {
  return (
    <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
      <rect width="24" height="24" rx="6" fill="#fff" stroke="#e0e0e0" strokeWidth="1" />
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" fill="#34A853" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
      <rect width="24" height="24" rx="6" fill="#25D366" />
      <path d="M12 3.5A8.5 8.5 0 0 0 4.58 16.14L3.5 20.5l4.5-1.17A8.5 8.5 0 1 0 12 3.5zm4.74 11.88c-.2.56-1.16 1.08-1.6 1.14-.44.06-.84.2-2.82-.6s-3.24-2.88-3.34-3.02c-.1-.14-.84-1.12-.84-2.14s.54-1.52.72-1.72c.18-.2.4-.26.54-.26s.26 0 .38.01c.12.01.28-.04.44.34.16.38.56 1.36.6 1.46.04.1.08.22.02.34-.06.14-.1.22-.2.34-.1.12-.2.26-.3.36-.1.1-.2.22-.08.42.12.2.52.86 1.12 1.4.78.68 1.42.9 1.62 1 .2.1.32.08.44-.04.12-.12.5-.58.64-.78.14-.2.26-.16.44-.1.18.06 1.14.54 1.34.64.2.1.32.14.38.22.04.08.04.48-.16 1.04z" fill="#fff" />
    </svg>
  );
}

function CheckCircleSmall() {
  return (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="none" style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0 }}>
      <circle cx="12" cy="12" r="10" fill="#2d6a4f" />
      <path d="M8 12l2.5 2.5L16 9" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════
   1. ReviewManagementVisual
   ═══════════════════════════════════════════════════════ */

function StarRow({ rating, size = 14 }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '1px' }}>
      {[1, 2, 3, 4, 5].map(i => (
        <svg key={i} width={size} height={size} viewBox="0 0 16 16" fill="none">
          <path
            d="M8 1.33L10.06 5.5L14.67 6.18L11.33 9.43L12.12 14.02L8 11.85L3.88 14.02L4.67 9.43L1.33 6.18L5.94 5.5L8 1.33Z"
            fill={i <= Math.floor(rating) ? '#FFC933' : i - 0.5 <= rating ? 'rgba(255,201,51,0.5)' : '#E0E0E0'}
            stroke="#FFC933" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1"
          />
        </svg>
      ))}
    </div>
  );
}

function BarMetric({ label, value, color }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
      <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: '16px', color: '#666', flexShrink: 0, width: 90, textAlign: 'right' }}>
        {label}
      </span>
      <div style={{ flex: 1, height: '9px', borderRadius: '9999px', background: '#E8E8E8' }}>
        <div style={{ height: '100%', borderRadius: '9999px', width: `${value}%`, background: color, transition: 'width 0.8s ease' }} />
      </div>
    </div>
  );
}

function ReviewDot({ filled }) {
  return (
    <span style={{ display: 'inline-block', width: '15px', height: '15px', borderRadius: '50%', background: filled ? '#3c7669' : '#D1D5DB' }} />
  );
}

function ReviewManagementVisual() {
  return (
    <div style={{ position: 'relative', width: '750px', height: '650px' }}>
      {/* Card 1: Reviews Score */}
      <div style={{ position: 'absolute', borderRadius: '16px', top: 20, left: 15, width: 420, background: 'white', boxShadow: '0 16px 52px rgba(0,0,0,0.1), 0 0 0 1px rgba(0,0,0,0.04)', padding: '28px', zIndex: 2 }}>
        <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: '22px', margin: 0, marginBottom: '3px', color: '#3c7669', fontWeight: 700, lineHeight: '30px' }}>
          Your Reviews Score is rising —
        </p>
        <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: '18px', color: '#888', margin: 0, marginBottom: '21px', lineHeight: '25px' }}>
          You're winning where it matters most.
        </p>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '24px', marginBottom: '21px' }}>
          <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: '63px', flexShrink: 0, color: '#3c7669', fontWeight: 700, lineHeight: '66px' }}>4.5</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '9px', flex: 1, paddingTop: '6px' }}>
            <BarMetric label="Response" value={92} color="#3c7669" />
            <BarMetric label="Rating" value={88} color="#3c7669" />
            <BarMetric label="Volume" value={72} color="#3c7669" />
          </div>
        </div>
        <div style={{ paddingTop: '15px', display: 'flex', flexDirection: 'column', gap: '9px', borderTop: '1px solid #eee' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: '18px', color: '#333', fontWeight: 500 }}>The Garden Bistro</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
              <StarRow rating={4.5} size={18} />
              <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: '16px', color: '#888' }}>4.5 · 120 Reviews</span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: '18px', color: '#333', fontWeight: 500 }}>Blue Plate Cafe</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '9px' }}>
              <StarRow rating={4} size={18} />
              <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: '16px', color: '#888' }}>3.5 · 175 Reviews</span>
            </div>
          </div>
        </div>
      </div>

      {/* Card 2: Restaurant Photo */}
      <div style={{ position: 'absolute', borderRadius: '16px', overflow: 'hidden', top: 10, right: 0, width: 340, height: 280, boxShadow: '0 16px 52px rgba(0,0,0,0.14)', zIndex: 1 }}>
        <img
          src="https://images.unsplash.com/photo-1768949005507-8c0f571285f4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cHNjYWxlJTIwcmVzdGF1cmFudCUyMGludGVyaW9yJTIwd2FybSUyMGxpZ2h0aW5nJTIwZGluaW5nfGVufDF8fHx8MTc3MzMxMTM4M3ww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Restaurant interior"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{ position: 'absolute', top: 16, right: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', width: '56px', height: '56px', borderRadius: '50%', background: 'white', boxShadow: '0 3px 18px rgba(0,0,0,0.15)' }}>
          <svg width={30} height={30} viewBox="0 0 17.9948 17.9948" fill="none">
            <g clipPath="url(#gbadge)">
              <path d="M17.9948 9.20529C17.9948 8.56729 17.9398 7.92529 17.8248 7.29529H9.17578V10.9213H14.1348C13.9258 12.0833 13.2488 13.1163 12.2568 13.7643L12.2388 13.8783L15.0138 16.0583L15.2058 16.0773C16.9998 14.4153 17.9948 11.9913 17.9948 9.20529Z" fill="#4285F4" />
              <path d="M9.17578 18.4958C11.6548 18.4958 13.7418 17.6528 15.2058 16.0778L12.2568 13.7648C11.4138 14.3478 10.2858 14.6548 9.17578 14.6548C6.77078 14.6548 4.73678 12.9828 3.98878 10.7458L3.87978 10.7548L0.997781 13.0138L0.960781 13.1168C2.41378 16.0028 5.62478 18.4958 9.17578 18.4958Z" fill="#34A853" />
              <path d="M3.98878 10.7453C3.78178 10.1623 3.66478 9.54034 3.66478 8.90034C3.66478 8.26034 3.78178 7.63834 3.97778 7.05534L3.97278 6.93334L1.05678 4.63934L0.960781 4.68334C0.318781 5.96734-0.00421904 7.38534-0.00421904 8.90034C-0.00421904 10.4153 0.318781 11.8333 0.960781 13.1173L3.98878 10.7453Z" fill="#FBBC05" />
              <path d="M9.17578 3.14593C10.8998 3.14593 12.0678 3.89593 12.7388 4.52393L15.2668 2.05993C13.7318 0.630929 11.6548-0.195068 9.17578-0.195068C5.62478-0.195068 2.41378 2.29793 0.960781 5.18393L3.97778 7.05593C4.73678 4.81893 6.77078 3.14593 9.17578 3.14593Z" fill="#EA4335" />
            </g>
            <defs><clipPath id="gbadge"><rect fill="white" height="17.9948" width="17.9948" /></clipPath></defs>
          </svg>
        </div>
      </div>

      {/* Card 3: Review + Reply */}
      <div style={{ position: 'absolute', borderRadius: '16px', bottom: 30, left: 30, right: 30, width: 'auto', maxWidth: 690, background: 'white', boxShadow: '0 20px 60px rgba(0,0,0,0.1), 0 0 0 1px rgba(0,0,0,0.04)', padding: '28px', zIndex: 3 }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '18px', marginBottom: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '56px', height: '56px', borderRadius: '50%', flexShrink: 0, background: '#E8533F' }}>
            <span style={{ fontFamily: "'Poppins',sans-serif", color: 'white', fontSize: '24px', fontWeight: 600 }}>S</span>
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: '22px', color: '#222', margin: 0, fontWeight: 600, lineHeight: '30px' }}>Sarah Mitchell</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '9px', marginTop: '4px' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', borderRadius: '6px', padding: '2px 9px', fontFamily: "'Poppins',sans-serif", fontSize: '14px', color: 'white', background: '#3c7669', fontWeight: 600 }}>Elite '25</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', borderRadius: '6px', padding: '2px 9px', fontFamily: "'Poppins',sans-serif", fontSize: '14px', background: '#FFF3D0', color: '#a17800', fontWeight: 600 }}>All-Star</span>
              <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: '15px', color: '#999' }}>29 reviews · 35 photos</span>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            {[true, true, true, true, false].map((filled, i) => <ReviewDot key={i} filled={filled} />)}
          </div>
          <span style={{ fontFamily: "'Poppins',sans-serif", fontSize: '22px', marginLeft: '6px', color: '#3c7669', fontWeight: 700 }}>4.0</span>
        </div>

        <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: '18px', color: '#444', margin: 0, marginBottom: '18px', lineHeight: '27px' }}>
          Food was absolutely fantastic at The Garden Bistro. The grilled salmon was outstanding and the cheesecake was
        </p>

        <div style={{ borderRadius: '12px', padding: '20px', background: 'rgba(60,118,105,0.06)', borderLeft: '4px solid #3c7669' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '34px', height: '34px', borderRadius: '50%', flexShrink: 0, background: '#3c7669' }}>
              <span style={{ fontFamily: "'Poppins',sans-serif", color: 'white', fontSize: '15px', fontWeight: 700 }}>v</span>
            </div>
            <div>
              <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: '17px', color: '#222', margin: 0, fontWeight: 600, lineHeight: '22px' }}>The Garden Bistro</p>
              <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: '14px', margin: 0, color: '#3c7669', fontWeight: 500 }}>Owner · via Vera AI</p>
            </div>
          </div>
          <p style={{ fontFamily: "'Poppins',sans-serif", fontSize: '17px', color: '#444', margin: 0, lineHeight: '26px' }}>
            Thank you Sarah! So glad you loved the grilled salmon. We're working on weekend wait times — hope to see you again soon!
          </p>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   2. VoiceVisual
   ═══════════════════════════════════════════════════════ */

const voiceExamples = [
  {
    command: '"Vera, post this picture on social media"',
    label: 'Social Media',
    icon: '\u{1F4F8}',
    results: [
      { text: 'Posted on', icons: [<InstagramIcon key="ig" />, <FacebookIcon key="fb" />, <GoogleIconSmall key="g" />] },
      { text: 'Enhanced photo for better reach' },
    ],
  },
  {
    command: '"Change opening time for Independence Day"',
    label: 'Business Hours',
    icon: '\u{1F550}',
    results: [
      { text: 'Hours updated on', icons: [<GoogleMapsIcon key="gm" />, <GoogleIconSmall key="g" />] },
      { text: 'Holiday schedule set for Aug 15' },
    ],
  },
  {
    command: '"Reply to all 5-star reviews from this week"',
    label: 'Reviews',
    icon: '\u2B50',
    results: [
      { text: 'Replied to 8 reviews on', icons: [<GoogleIconSmall key="g" />] },
      { text: 'Personalized responses for each' },
    ],
  },
  {
    command: '"Create a weekend brunch offer with 20% off"',
    label: 'Offers',
    icon: '\u{1F389}',
    results: [
      { text: 'Offer live on', icons: [<GoogleMapsIcon key="gm" />, <WhatsAppIcon key="wa" />] },
      { text: 'Weekend brunch 20% off published' },
    ],
  },
];

function VoiceWaveform({ barCount = 7, height = 28 }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '3px', height: `${height}px` }}>
      {Array.from({ length: barCount }).map((_, i) => (
        <div
          key={i}
          style={{
            width: '4px',
            borderRadius: '2px',
            background: 'linear-gradient(to top, #2d6a4f, #52b788)',
            animation: `voiceWaveBar 0.8s ease-in-out ${i * 0.09}s infinite alternate`,
          }}
        />
      ))}
    </div>
  );
}

function getOffsetRelativeTo(el, ancestor) {
  let x = 0;
  let y = 0;
  let current = el;
  while (current && current !== ancestor) {
    x += current.offsetLeft;
    y += current.offsetTop;
    current = current.offsetParent;
  }
  return { x, y };
}

function ConnectorOverlay({ activeIdx, containerRef }) {
  const [pathD, setPathD] = useState('');
  const [dots, setDots] = useState({ sx: 0, sy: 0, ex: 0, ey: 0 });
  const [size, setSize] = useState({ w: 0, h: 0 });
  const prevActiveIdx = useRef(activeIdx);
  const rafId = useRef(0);

  const measure = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const listeningCard = container.querySelector('[data-listening-card]');
    const activeCard = container.querySelector(`[data-cmd-idx="${activeIdx}"]`);
    if (!listeningCard || !activeCard) return;

    const lPos = getOffsetRelativeTo(listeningCard, container);
    const aPos = getOffsetRelativeTo(activeCard, container);

    const lH = listeningCard.offsetHeight;
    const aW = activeCard.offsetWidth;
    const aH = activeCard.offsetHeight;

    const sx = lPos.x;
    const sy = lPos.y + lH * 0.4;

    const isRightCol = activeIdx % 2 === 1;

    const card0 = container.querySelector(`[data-cmd-idx="0"]`);
    const card1 = container.querySelector(`[data-cmd-idx="1"]`);
    const isMobile = card0 && card1 && getOffsetRelativeTo(card0, container).x === getOffsetRelativeTo(card1, container).x;

    const indent = 20;
    const leftX = sx - indent;
    const cr = 10;

    let d;
    let ex;
    let ey;

    if (!isRightCol || isMobile) {
      ex = aPos.x;
      ey = aPos.y + aH * 0.5;
      const horizDist = sx - leftX;
      const vertDist = Math.abs(ey - sy);
      const safeCr = Math.max(Math.min(cr, horizDist - 1, vertDist / 2 - 1), 2);

      d = [
        `M ${sx} ${sy}`, `L ${leftX + safeCr} ${sy}`,
        `Q ${leftX} ${sy} ${leftX} ${sy + safeCr}`,
        `L ${leftX} ${ey - safeCr}`,
        `Q ${leftX} ${ey} ${leftX + safeCr} ${ey}`,
        `L ${ex} ${ey}`,
        `Q ${ex} ${ey} ${ex} ${ey}`, `L ${ex} ${ey}`,
        `Q ${ex} ${ey} ${ex} ${ey}`, `L ${ex} ${ey}`,
        `Q ${ex} ${ey} ${ex} ${ey}`, `L ${ex} ${ey}`,
      ].join(' ');
    } else {
      ex = aPos.x + aW;
      ey = aPos.y + aH * 0.5;

      const allCards = container.querySelectorAll('[data-cmd-idx]');
      let gridBottom = 0;
      allCards.forEach(card => {
        const cPos = getOffsetRelativeTo(card, container);
        const cH = card.offsetHeight;
        gridBottom = Math.max(gridBottom, cPos.y + cH);
      });
      const bottomY = gridBottom + indent;
      const rightX = ex + indent;
      const safeCr = Math.max(Math.min(cr, indent - 2), 2);

      d = [
        `M ${sx} ${sy}`, `L ${leftX + safeCr} ${sy}`,
        `Q ${leftX} ${sy} ${leftX} ${sy + safeCr}`,
        `L ${leftX} ${bottomY - safeCr}`,
        `Q ${leftX} ${bottomY} ${leftX + safeCr} ${bottomY}`,
        `L ${rightX - safeCr} ${bottomY}`,
        `Q ${rightX} ${bottomY} ${rightX} ${bottomY - safeCr}`,
        `L ${rightX} ${ey + safeCr}`,
        `Q ${rightX} ${ey} ${rightX - safeCr} ${ey}`,
        `L ${ex} ${ey}`,
        `Q ${ex} ${ey} ${ex} ${ey}`, `L ${ex} ${ey}`,
      ].join(' ');
    }

    setPathD(d);
    setDots({ sx, sy, ex, ey });
    setSize({ w: container.scrollWidth, h: container.scrollHeight });
  }, [activeIdx, containerRef]);

  useEffect(() => {
    const doubleRaf = () => {
      rafId.current = requestAnimationFrame(() => {
        rafId.current = requestAnimationFrame(() => measure());
      });
    };
    doubleRaf();
    window.addEventListener('resize', measure);
    let ro;
    if (containerRef.current) {
      ro = new ResizeObserver(() => measure());
      ro.observe(containerRef.current);
    }
    return () => {
      cancelAnimationFrame(rafId.current);
      window.removeEventListener('resize', measure);
      if (ro) ro.disconnect();
    };
  }, [measure]);

  useEffect(() => {
    if (prevActiveIdx.current !== activeIdx) {
      prevActiveIdx.current = activeIdx;
      measure();
      const t1 = setTimeout(() => measure(), 50);
      const t2 = setTimeout(() => measure(), 500);
      return () => { clearTimeout(t1); clearTimeout(t2); };
    }
  }, [activeIdx, measure]);

  if (size.w === 0) return null;

  const easing = 'cubic-bezier(0.4, 0, 0.2, 1)';
  const dur = '0.5s';

  return (
    <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', overflow: 'visible', zIndex: 5 }} fill="none">
      <path d={pathD} stroke="#2d6a4f" strokeWidth="2.5" strokeDasharray="6 5" strokeLinecap="round" strokeLinejoin="round" style={{ transition: `d ${dur} ${easing}` }} />
      <circle cx={dots.sx} cy={dots.sy} r={5} fill="#1b4332" stroke="#fff" strokeWidth={2} style={{ transition: `cx ${dur} ${easing}, cy ${dur} ${easing}` }} />
      <circle cx={dots.ex} cy={dots.ey} r={5} fill="#1b4332" stroke="#fff" strokeWidth={2} style={{ transition: `cx ${dur} ${easing}, cy ${dur} ${easing}` }} />
    </svg>
  );
}

function VoiceVisual() {
  const [activeIdx, setActiveIdx] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIdx(prev => (prev + 1) % voiceExamples.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      ref={containerRef}
      style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', flexDirection: 'column', gap: '20px', paddingLeft: '24px', paddingRight: '24px', paddingBottom: '12px' }}
    >
      <ConnectorOverlay activeIdx={activeIdx} containerRef={containerRef} />

      {/* Big Listening Card */}
      <div
        data-listening-card
        style={{ background: 'linear-gradient(135deg, #f6f9f6 0%, #eef4ee 100%)', borderRadius: '20px', padding: '28px 28px 24px', boxShadow: '0 4px 24px rgba(0,0,0,0.06), 0 1px 4px rgba(0,0,0,0.04)', border: '1px solid #e0ebe0', position: 'relative', zIndex: 2 }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ position: 'relative', flexShrink: 0 }}>
            <div style={{ position: 'absolute', inset: '-7px', borderRadius: '50%', background: 'rgba(45,106,79,0.12)', animation: 'voicePulseRing 2s ease-in-out infinite' }} />
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '48px', height: '48px', borderRadius: '50%', background: 'linear-gradient(135deg, #1b4332, #2d6a4f)', position: 'relative' }}>
              <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                <line x1="12" y1="19" x2="12" y2="23" />
                <line x1="8" y1="23" x2="16" y2="23" />
              </svg>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontFamily: inter, fontSize: '13px', fontWeight: 700, color: '#2d6a4f', textTransform: 'uppercase', letterSpacing: '1px' }}>Listening...</span>
            <VoiceWaveform barCount={8} height={28} />
          </div>
        </div>
        <p
          key={activeIdx}
          style={{ margin: 0, fontFamily: inter, fontSize: '16px', fontWeight: 400, color: '#6b7b6b', lineHeight: '24px', marginTop: '16px', paddingLeft: '64px', animation: 'voiceTextIn 0.35s ease both', fontStyle: 'italic' }}
        >
          {voiceExamples[activeIdx].command}
        </p>
      </div>

      {/* Voice command grid */}
      <div
        className="voice-cmd-grid"
        style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px', position: 'relative', zIndex: 2 }}
      >
        {voiceExamples.map((ex, i) => {
          const isActive = i === activeIdx;
          return (
            <div
              key={ex.label}
              data-cmd-idx={i}
              onClick={() => setActiveIdx(i)}
              style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', padding: '16px 18px', borderRadius: '14px', background: isActive ? '#e8f5e9' : '#f7f7f5', border: isActive ? '1.5px solid #b7e4c7' : '1.5px solid transparent', cursor: 'pointer', transition: 'all 0.25s ease' }}
            >
              <span style={{ fontSize: '22px', lineHeight: '28px', flexShrink: 0 }}>{ex.icon}</span>
              <div style={{ minWidth: 0 }}>
                <span style={{ fontFamily: inter, fontSize: '15px', fontWeight: 600, color: isActive ? '#1b4332' : '#1a1a1a', lineHeight: '22px', display: 'block' }}>{ex.label}</span>
                {isActive ? (
                  <div style={{ marginTop: '5px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    {ex.results.map((r, ri) => (
                      <span key={ri} style={{ fontFamily: inter, fontSize: '13px', fontWeight: 500, color: '#2d6a4f', lineHeight: '20px', display: 'flex', alignItems: 'flex-start', gap: '5px' }}>
                        <span style={{ marginTop: '2px', flexShrink: 0 }}><CheckCircleSmall /></span>
                        <span style={{ display: 'inline' }}>
                          {r.text}{' '}
                          {r.icons && r.icons.map((icon, ii) => (
                            <span key={ii} style={{ display: 'inline-flex', verticalAlign: 'middle', marginLeft: '2px' }}>{icon}</span>
                          ))}
                        </span>
                      </span>
                    ))}
                  </div>
                ) : (
                  <span style={{ fontFamily: inter, fontSize: '13px', fontWeight: 400, color: '#7a7a7a', lineHeight: '20px', marginTop: '3px', display: 'block', wordBreak: 'break-word' }}>{ex.command}</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Stats strip */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginTop: '16px', paddingLeft: '4px', position: 'relative', zIndex: 2 }}>
        {[
          { value: '12+', label: 'Languages' },
          { value: '<3s', label: 'Response' },
          { value: '0', label: 'Learning curve' },
        ].map(s => (
          <div key={s.label} style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontFamily: 'Poppins, sans-serif', fontSize: '18px', fontWeight: 800, color: '#2d6a4f', lineHeight: '24px' }}>{s.value}</span>
            <span style={{ fontFamily: inter, fontSize: '11px', fontWeight: 500, color: '#7a7a7a', lineHeight: '14px', marginTop: '1px' }}>{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   3. PhotoEnhancementVisual
   ═══════════════════════════════════════════════════════ */

const PHOTO_IMG = 'https://lh3.googleusercontent.com/xwqNs32bPRw_0pONEEP5IrVkFy-bHBN4VO0nkwubc1dL9P4wGx-ecvXcnXxFR6YRZc6yjeG7WcIx7VRHALflaM0cEN9y9MBhxTJlquU=h450-rw';

function PhoneIcon() {
  return (
    <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
      <line x1="12" y1="18" x2="12" y2="18" />
    </svg>
  );
}

function SparkleIcon() {
  return (
    <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2L8 8.5 2 12l6 3.5L12 22l4-6.5L22 12l-6-3.5z" />
    </svg>
  );
}

function PhotoEnhancementVisual() {
  return (
    <div style={{ position: 'relative', width: '750px', height: '600px' }}>
      {/* Before card */}
      <div style={{ position: 'absolute', top: 40, left: 50, width: 260, borderRadius: 20, background: '#fff', transform: 'rotate(-3deg)', boxShadow: '0 20px 48px rgba(0,0,0,0.10), 0 0 0 1px rgba(0,0,0,0.04)', zIndex: 1, overflow: 'hidden' }}>
        <div style={{ height: 320, overflow: 'hidden', position: 'relative' }}>
          <img src={PHOTO_IMG} alt="Raw phone camera photo" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.68) saturate(0.45) contrast(0.82)' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'repeating-conic-gradient(rgba(0,0,0,0.03) 0% 25%, transparent 0% 50%) 0 0 / 4px 4px', mixBlendMode: 'multiply' }} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', padding: '12px', fontFamily: "'Inter',sans-serif", fontSize: '13px', letterSpacing: '1px', textTransform: 'uppercase', color: '#999', fontWeight: 700, background: '#fff' }}>
          <PhoneIcon /> Raw · Phone Camera
        </div>
      </div>

      {/* After card */}
      <div style={{ position: 'absolute', top: 20, right: 80, width: 310, borderRadius: 20, background: '#fff', transform: 'rotate(2deg)', boxShadow: '0 28px 68px rgba(0,0,0,0.14), 0 0 0 1px rgba(0,0,0,0.04)', zIndex: 3, overflow: 'hidden' }}>
        <div style={{ height: 370, overflow: 'hidden', position: 'relative' }}>
          <img src={PHOTO_IMG} alt="AI enhanced photo" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(1.08) saturate(1.2) contrast(1.05)' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, transparent 60%, rgba(16,185,129,0.08) 100%)' }} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', padding: '12px', fontFamily: "'Inter',sans-serif", fontSize: '13px', letterSpacing: '1px', textTransform: 'uppercase', color: '#10b981', fontWeight: 700, background: '#fff' }}>
          <SparkleIcon /> Enhanced · AI Processed
        </div>
      </div>

      {/* Arrow connector */}
      <div style={{ position: 'absolute', display: 'flex', alignItems: 'center', justifyContent: 'center', top: 165, left: 335, marginLeft: -30, width: 60, height: 60, borderRadius: '50%', background: '#fff', boxShadow: '0 8px 28px rgba(0,0,0,0.12)', zIndex: 5 }}>
        <svg width={26} height={26} viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 12h14M12 5l7 7-7 7" />
        </svg>
      </div>

      {/* Notification card */}
      <div style={{ position: 'absolute', borderRadius: '20px', bottom: 50, left: 0, right: 0, marginLeft: 'auto', marginRight: 'auto', width: 520, background: '#fff', padding: '20px 24px', boxShadow: '0 20px 56px rgba(0,0,0,0.09), 0 0 0 1px rgba(0,0,0,0.03)', zIndex: 4 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
          <img src="https://lh3.googleusercontent.com/TPTZgIyqTro73jSNTmtzpMyOeSSSh_57lvdWDGCbORAW8oGHoSOqUuLX6S7kDXaEwQ_JjzVeXcgNSR4J4R-RBPdFJ-MU1xE0o4HKG5bk=h450-rw" alt="Vera" style={{ width: '38px', height: '38px', borderRadius: '10px', objectFit: 'cover', flexShrink: 0 }} />
          <div style={{ flex: 1 }}>
            <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '16px', color: '#111', fontWeight: 700 }}>Vera by magicpin</span>
            <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '13px', color: '#999', marginLeft: '8px' }}>Just now</span>
          </div>
        </div>
        <p style={{ fontFamily: "'Inter',sans-serif", fontSize: '15px', color: '#555', margin: 0, marginBottom: '14px', lineHeight: '23px' }}>
          Photo enhanced &amp; posted to Google! ✨ Caption: <em style={{ color: '#222' }}>"Grilled Salmon with Garden Vegetables"</em>
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '13px', borderRadius: '8px', padding: '5px 12px', background: '#f0fdf4', color: '#10b981', fontWeight: 700 }}>✓ Published to Google</span>
          <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '13px', borderRadius: '8px', padding: '5px 12px', background: '#f0fdf4', color: '#10b981', fontWeight: 700 }}>✓ SEO Caption Added</span>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   4. ProfileOptimizationVisual
   ═══════════════════════════════════════════════════════ */

function GoogleIconProfile({ size = 28 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  );
}

function RatingBar({ stars, pct }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '13px', color: '#666', flexShrink: 0, width: 14, fontWeight: 500 }}>{stars}</span>
      <div style={{ flex: 1, height: '8px', borderRadius: '4px', background: '#e0e0e0' }}>
        <div style={{ height: '100%', borderRadius: '4px', width: `${pct}%`, background: '#f59e0b' }} />
      </div>
    </div>
  );
}

function ProfileOptimizationVisual() {
  return (
    <div style={{ position: 'relative', width: 750, height: 600 }}>
      {/* Search bar */}
      <div style={{ position: 'absolute', display: 'flex', alignItems: 'center', gap: '14px', borderRadius: '9999px', top: 20, left: 50, right: 50, padding: '14px 22px', background: '#fff', boxShadow: '0 4px 20px rgba(0,0,0,0.08), 0 0 0 1px rgba(0,0,0,0.06)', zIndex: 5 }}>
        <GoogleIconProfile size={26} />
        <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '18px', color: '#333', flex: 1, fontWeight: 400 }}>best brunch near me</span>
        <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#4285F4" strokeWidth={2}>
          <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
        </svg>
      </div>

      {/* AI Overview chip */}
      <div style={{ position: 'absolute', borderRadius: '16px', top: 85, left: 50, right: 50, padding: '16px 20px', background: '#fff', boxShadow: '0 4px 16px rgba(0,0,0,0.05)', borderLeft: '3px solid #8b5cf6', zIndex: 4 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '7px', marginBottom: '6px' }}>
          <svg width={15} height={15} viewBox="0 0 24 24"><path d="M12 2L8 8.5 2 12l6 3.5L12 22l4-6.5L22 12l-6-3.5z" fill="#8b5cf6" /></svg>
          <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '14px', color: '#8b5cf6', fontWeight: 700 }}>AI Overview</span>
        </div>
        <p style={{ fontFamily: "'Inter',sans-serif", fontSize: '15px', color: '#444', margin: 0, lineHeight: '22px' }}>
          For a top-rated farm-to-table brunch experience, The Garden Bistro is highly recommended.
        </p>
      </div>

      {/* Business Listing Card */}
      <div style={{ position: 'absolute', borderRadius: '20px', overflow: 'hidden', top: 185, left: 50, width: 440, background: '#fff', boxShadow: '0 20px 56px rgba(0,0,0,0.09), 0 0 0 1px rgba(0,0,0,0.04)', zIndex: 3 }}>
        <div style={{ padding: '18px 20px 0' }}>
          <h3 style={{ fontFamily: "'Inter',sans-serif", fontSize: '20px', color: '#111', margin: 0, marginBottom: '4px', fontWeight: 700 }}>The Garden Bistro</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
            <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '15px', fontWeight: 600 }}>4.5</span>
            <span style={{ fontSize: '14px', color: '#f59e0b' }}>★★★★★</span>
            <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '14px', color: '#666' }}>(120) · $20–35</span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '4px', padding: '0 20px', marginBottom: '12px' }}>
          <div style={{ flex: 1, height: '90px', borderRadius: '10px', overflow: 'hidden' }}>
            <img src="https://images.unsplash.com/photo-1708782341026-f4877b52fee7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400" alt="Menu item" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ flex: 1, height: '90px', borderRadius: '10px', overflow: 'hidden' }}>
            <img src="https://images.unsplash.com/photo-1643757343278-5d50309dfa44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400" alt="Menu item" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        </div>
        <div style={{ borderTop: '1px solid #f0f0f0', padding: '14px 20px 18px' }}>
          <h4 style={{ fontFamily: "'Inter',sans-serif", fontSize: '15px', color: '#111', margin: 0, marginBottom: '10px', fontWeight: 600 }}>Google review summary</h4>
          <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '5px' }}>
              <RatingBar stars={5} pct={70} />
              <RatingBar stars={4} pct={50} />
              <RatingBar stars={3} pct={15} />
            </div>
            <div style={{ textAlign: 'center', flexShrink: 0, minWidth: 55 }}>
              <div style={{ fontFamily: "'Inter',sans-serif", fontSize: '36px', color: '#111', fontWeight: 700, lineHeight: 1 }}>4.5</div>
              <div style={{ fontSize: '14px', color: '#f59e0b', marginTop: '2px' }}>★★★★☆</div>
            </div>
          </div>
        </div>
      </div>

      {/* Restaurant Interior */}
      <div style={{ position: 'absolute', borderRadius: '18px', overflow: 'hidden', top: 220, right: 45, width: 240, height: 290, transform: 'rotate(1.5deg)', boxShadow: '0 20px 52px rgba(0,0,0,0.14)', zIndex: 4 }}>
        <img src="https://images.unsplash.com/photo-1764358868789-400fb3d39fb7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400" alt="Restaurant interior" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   5. LeadCaptureVisual
   ═══════════════════════════════════════════════════════ */

function LeadCaptureVisual() {
  return (
    <div style={{ position: 'relative', width: 750, height: 600 }}>
      {/* Google Post Card */}
      <div style={{ position: 'absolute', borderRadius: '20px', overflow: 'hidden', top: 25, left: 40, width: 340, background: '#fff', boxShadow: '0 20px 56px rgba(0,0,0,0.10), 0 0 0 1px rgba(0,0,0,0.04)', zIndex: 2 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 18px' }}>
          <div style={{ width: '42px', height: '42px', borderRadius: '50%', overflow: 'hidden', flexShrink: 0, border: '1.5px solid #e0e0e0' }}>
            <img src="https://images.unsplash.com/photo-1616141037999-d155039f3f11?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=200" alt="The Garden Bistro" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div>
            <div style={{ fontFamily: "'Inter',sans-serif", fontSize: '17px', color: '#111', fontWeight: 700 }}>The Garden Bistro</div>
            <div style={{ fontFamily: "'Inter',sans-serif", fontSize: '13px', color: '#999' }}>2 hours ago</div>
          </div>
        </div>
        <div style={{ height: 170, overflow: 'hidden' }}>
          <img src="https://images.unsplash.com/photo-1636750252103-f5287f937e1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600" alt="Weekend special" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div style={{ padding: '14px 18px 16px' }}>
          <div style={{ fontFamily: "'Inter',sans-serif", fontSize: '17px', color: '#111', marginBottom: '4px', fontWeight: 700 }}>Weekend Special!</div>
          <div style={{ fontFamily: "'Inter',sans-serif", fontSize: '15px', color: '#555', marginBottom: '12px', lineHeight: '22px' }}>20% off brunch for groups of 4+.</div>
          <div style={{ fontFamily: "'Inter',sans-serif", fontSize: '15px', textAlign: 'center', borderRadius: '8px', fontWeight: 700, color: '#1a73e8', border: '2px solid #1a73e8', padding: '10px 16px' }}>Book now</div>
        </div>
      </div>

      {/* Customer Booking chip */}
      <div style={{ position: 'absolute', borderRadius: '20px', top: 40, right: 50, width: 300, background: '#fff', padding: '20px', boxShadow: '0 16px 44px rgba(0,0,0,0.08), 0 0 0 1px rgba(0,0,0,0.04)', zIndex: 3 }}>
        <div style={{ fontFamily: "'Inter',sans-serif", fontSize: '12px', marginBottom: '14px', fontWeight: 700, color: '#10b981', letterSpacing: '0.8px' }}>CUSTOMER BOOKS</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: '44px', height: '44px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontFamily: "'Inter',sans-serif", fontSize: '15px', color: 'white', background: 'linear-gradient(135deg, #f97316, #ef4444)', fontWeight: 700 }}>EP</div>
          <div>
            <div style={{ fontFamily: "'Inter',sans-serif", fontSize: '16px', color: '#111', fontWeight: 700 }}>Emily Parker</div>
            <div style={{ fontFamily: "'Inter',sans-serif", fontSize: '13px', color: '#888' }}>4 guests · Thu 8:30 PM</div>
          </div>
        </div>
      </div>

      {/* Leads Dashboard */}
      <div style={{ position: 'absolute', borderRadius: '20px', overflow: 'hidden', bottom: 40, left: 55, right: 55, maxWidth: 610, background: '#fff', boxShadow: '0 24px 60px rgba(0,0,0,0.09), 0 0 0 1px rgba(0,0,0,0.04)', zIndex: 4 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#fafafa', padding: '14px 22px', borderBottom: '1px solid #eee' }}>
          <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '17px', color: '#111', fontWeight: 700 }}>Your Leads Dashboard</span>
          <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '15px', color: '#10b981', fontWeight: 700 }}>↓ 23 this month</span>
        </div>
        <div style={{ padding: '10px 16px 14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', borderRadius: '12px', marginBottom: '6px', padding: '12px 14px', background: '#f0fdf4' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontFamily: "'Inter',sans-serif", fontSize: '15px', color: 'white', background: 'linear-gradient(135deg, #f97316, #ef4444)', fontWeight: 700 }}>EP</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: "'Inter',sans-serif", fontSize: '16px', color: '#111', fontWeight: 700 }}>Emily Parker</div>
              <div style={{ fontFamily: "'Inter',sans-serif", fontSize: '12px', color: '#888' }}>4 guests · Google Post</div>
            </div>
            <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '12px', borderRadius: '10px', fontWeight: 700, padding: '4px 12px', background: '#d1fae5', color: '#059669' }}>Converted</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', borderRadius: '12px', padding: '12px 14px' }}>
            <div style={{ width: '42px', height: '42px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontFamily: "'Inter',sans-serif", fontSize: '15px', color: 'white', background: 'linear-gradient(135deg, #3b82f6, #6366f1)', fontWeight: 700 }}>JT</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: "'Inter',sans-serif", fontSize: '16px', color: '#111', fontWeight: 700 }}>James Thompson</div>
              <div style={{ fontFamily: "'Inter',sans-serif", fontSize: '12px', color: '#888' }}>2 guests · Google Maps</div>
            </div>
            <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '12px', borderRadius: '10px', fontWeight: 700, padding: '4px 12px', background: '#dbeafe', color: '#2563eb' }}>New</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   6. AISearchRankingVisual
   ═══════════════════════════════════════════════════════ */

function ChatGPTLogo({ size = 26 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M22.282 9.821a5.985 5.985 0 00-.516-4.91 6.046 6.046 0 00-6.51-2.9A6.065 6.065 0 0011.66.42a6.044 6.044 0 00-5.77 4.21 5.985 5.985 0 00-4.002 2.9 6.046 6.046 0 00.743 7.097 5.98 5.98 0 00.516 4.911 6.046 6.046 0 006.51 2.9A6.06 6.06 0 0013.34 23.58a6.044 6.044 0 005.77-4.21 5.985 5.985 0 004.002-2.9 6.046 6.046 0 00-.743-7.097l-.087.449z" fill="white" />
    </svg>
  );
}

function ClaudeLogo({ size = 26 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 3C12 3 14.5 9.5 15 10.5C15.5 11.5 17 12 21 12C17 12 15.5 12.5 15 13.5C14.5 14.5 12 21 12 21C12 21 9.5 14.5 9 13.5C8.5 12.5 7 12 3 12C7 12 8.5 11.5 9 10.5C9.5 9.5 12 3 12 3Z" fill="#D4A27F" />
    </svg>
  );
}

function GeminiLogo({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      <path d="M12 2C12 2 14.8 8.5 15.5 10C16.2 11.5 18 12 22 12C18 12 16.2 12.5 15.5 14C14.8 15.5 12 22 12 22C12 22 9.2 15.5 8.5 14C7.8 12.5 6 12 2 12C6 12 7.8 11.5 8.5 10C9.2 8.5 12 2 12 2Z" fill="#4ecdc4" />
    </svg>
  );
}

function StarFilled() {
  return (
    <svg width={15} height={15} viewBox="0 0 16 16">
      <path d="M8 1.33L10.06 5.5L14.67 6.18L11.33 9.43L12.12 14.02L8 11.85L3.88 14.02L4.67 9.43L1.33 6.18L5.94 5.5L8 1.33Z" fill="#FFC933" stroke="#FFC933" strokeWidth="0.8" strokeLinejoin="round" />
    </svg>
  );
}

function AIIconBubble({ name, bg, shadow, children }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      <div style={{ position: 'absolute', right: 'calc(100% + 12px)', whiteSpace: 'nowrap', borderRadius: '8px', padding: '6px 12px', fontFamily: "'Inter',sans-serif", fontSize: '13px', pointerEvents: 'none', background: '#1a1a1a', color: '#fff', fontWeight: 600, boxShadow: '0 4px 16px rgba(0,0,0,0.2)', opacity: hovered ? 1 : 0, transform: hovered ? 'translateX(0)' : 'translateX(6px)', transition: 'opacity 0.25s ease, transform 0.25s ease' }}>
        {name}
        <div style={{ position: 'absolute', top: '50%', right: '-4px', transform: 'translateY(-50%)', width: 0, height: 0, borderTop: '5px solid transparent', borderBottom: '5px solid transparent', borderLeft: '5px solid #1a1a1a' }} />
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', width: 62, height: 62, background: bg, boxShadow: hovered ? `0 10px 32px ${shadow}, 0 0 0 3px rgba(255,255,255,0.15)` : `0 6px 24px ${shadow}`, transition: 'box-shadow 0.35s ease, transform 0.35s cubic-bezier(0.4,0,0.2,1)', transform: hovered ? 'scale(1.1)' : 'scale(1)' }}>
        {children}
      </div>
    </div>
  );
}

function AISearchRankingVisual() {
  const iconPositions = [
    { y: 55, lineY: 82 },
    { y: 155, lineY: 182 },
    { y: 255, lineY: 282 },
  ];

  return (
    <div style={{ position: 'relative', width: 750, height: 600 }}>
      {/* ChatGPT dark card */}
      <div style={{ position: 'absolute', borderRadius: '22px', overflow: 'hidden', top: 25, left: 40, width: 470, background: '#212121', boxShadow: '0 32px 80px rgba(0,0,0,0.24), 0 0 0 1px rgba(255,255,255,0.06)', zIndex: 2 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '18px 22px 14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ChatGPTLogo size={20} />
            <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '18px', color: 'white', fontWeight: 600 }}>ChatGPT</span>
          </div>
          <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.45)' }}>Search</span>
        </div>
        <div style={{ padding: '0 22px 16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: '12px', padding: '12px 16px', background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }}>
            <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '16px', color: 'white' }}>Best brunch spot in West Village?</span>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '30px', height: '30px', borderRadius: '50%', background: 'rgba(255,255,255,0.9)' }}>
              <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="#212121" strokeWidth={2.5} strokeLinecap="round"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
            </div>
          </div>
        </div>
        <div style={{ padding: '0 22px 24px' }}>
          <div style={{ borderRadius: '14px', padding: '18px 20px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.07)' }}>
            <p style={{ fontFamily: "'Inter',sans-serif", fontSize: '15px', margin: 0, marginBottom: '14px', color: 'rgba(255,255,255,0.65)', lineHeight: '22px' }}>Based on reviews and ratings, here's a top pick:</p>
            <div style={{ borderRadius: '10px', padding: '16px 18px', background: 'rgba(255,255,255,0.04)', borderLeft: '3px solid #10b981' }}>
              <h4 style={{ fontFamily: "'Inter',sans-serif", fontSize: '19px', color: 'white', margin: 0, marginBottom: '6px', fontWeight: 700 }}>The Garden Bistro</h4>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1px' }}>
                  {[1, 2, 3, 4, 5].map(i => <StarFilled key={i} />)}
                </div>
                <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '14px', color: '#FFC933', fontWeight: 600 }}>4.5 · 120 reviews</span>
              </div>
              <p style={{ fontFamily: "'Inter',sans-serif", fontSize: '14px', margin: 0, marginBottom: '12px', color: 'rgba(255,255,255,0.55)', lineHeight: '22px' }}>Farm-to-table spot known for seasonal brunch, craft cocktails, and group dining.</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <svg width={13} height={13} viewBox="0 0 24 24" fill="#10b981"><path d="M12 2L8 8.5 2 12l6 3.5L12 22l4-6.5L22 12l-6-3.5z" /></svg>
                <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '13px', color: '#10b981', fontWeight: 600 }}>Vera-optimized profile</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Dotted connector lines */}
      <svg style={{ position: 'absolute', pointerEvents: 'none', top: 0, left: 0, width: 750, height: 870, zIndex: 1 }}>
        {iconPositions.map((pos, i) => (
          <line key={i} x1="520" y1={pos.lineY} x2="608" y2={pos.lineY} stroke={i === 0 ? '#555' : i === 1 ? '#ccc' : '#3a3a5a'} strokeWidth="1.8" strokeDasharray="5 5" strokeLinecap="round" />
        ))}
      </svg>

      {/* AI Platform icons */}
      <div style={{ position: 'absolute', display: 'flex', flexDirection: 'column', gap: '38px', top: iconPositions[0].y, right: 55, zIndex: 3 }}>
        <AIIconBubble name="ChatGPT" bg="#212121" shadow="rgba(0,0,0,0.25)"><ChatGPTLogo size={28} /></AIIconBubble>
        <AIIconBubble name="Claude" bg="#F5F0EB" shadow="rgba(180,140,100,0.18)"><ClaudeLogo size={28} /></AIIconBubble>
        <AIIconBubble name="Gemini" bg="#1a1a2e" shadow="rgba(78,205,196,0.2)"><GeminiLogo size={26} /></AIIconBubble>
      </div>

      {/* Visibility Stats card */}
      <div style={{ position: 'absolute', borderRadius: '20px', bottom: 45, right: 40, width: 360, background: '#fff', padding: '22px 24px', boxShadow: '0 20px 56px rgba(0,0,0,0.09), 0 0 0 1px rgba(0,0,0,0.04)', zIndex: 4 }}>
        <h4 style={{ fontFamily: "'Inter',sans-serif", fontSize: '18px', color: '#111', margin: 0, marginBottom: '18px', fontWeight: 700 }}>Your Visibility This Month</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {[
            { label: 'ChatGPT mentions', value: '340%' },
            { label: 'Claude mentions', value: '210%' },
            { label: 'Gemini searches', value: '42%' },
          ].map(item => (
            <div key={item.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: 10, borderBottom: '1px solid #f3f3f3' }}>
              <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '16px', color: '#444' }}>{item.label}</span>
              <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '16px', color: '#10b981', fontWeight: 700 }}>↑ {item.value}</span>
            </div>
          ))}
        </div>
        <div style={{ marginTop: '16px', paddingTop: '14px', display: 'flex', alignItems: 'center', gap: '8px', borderTop: '1px solid #f0f0f0' }}>
          <svg width={15} height={15} viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 11-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
          </svg>
          <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '13px', color: '#888', fontWeight: 500 }}>Weekly auto-reports enabled</span>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   7. CustomerSupportVisual
   ═══════════════════════════════════════════════════════ */

function GoogleIconCS({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  );
}

function BlueTick() {
  return (
    <svg width={16} height={16} viewBox="0 0 24 24" fill="none">
      <path d="M4 12.5l3 3" stroke="#53bdeb" strokeWidth={2.2} strokeLinecap="round" />
      <path d="M8 12.5l3 3 9-9" stroke="#53bdeb" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CustomerSupportVisual() {
  return (
    <div style={{ position: 'relative', width: 750, height: 600 }}>
      {/* WhatsApp Chat Card */}
      <div style={{ position: 'absolute', borderRadius: '22px', overflow: 'hidden', top: 15, left: 40, width: 410, background: '#e5ddd5', boxShadow: '0 24px 64px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,0,0,0.05)', zIndex: 2 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px 20px', background: '#075e54' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '42px', height: '42px', borderRadius: '50%', flexShrink: 0, background: '#25d366' }}>
            <svg width={20} height={20} viewBox="0 0 24 24" fill="#fff"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" /></svg>
          </div>
          <div>
            <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '18px', color: 'white', fontWeight: 700 }}>The Garden Bistro</span>
            <div style={{ fontFamily: "'Inter',sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.7)' }}>Vera AI · Replies instantly</div>
          </div>
        </div>

        <div style={{ padding: '18px 16px 20px', background: '#e5ddd5', backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23d4ccc4' fill-opacity='0.3'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }}>
          {/* Customer message */}
          <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: '8px' }}>
            <div style={{ borderRadius: '12px', borderTopLeftRadius: '3px', maxWidth: 280, padding: '12px 14px 6px', background: '#fff', boxShadow: '0 1px 2px rgba(0,0,0,0.06)' }}>
              <p style={{ fontFamily: "'Inter',sans-serif", fontSize: '15px', color: '#111', margin: 0, lineHeight: '22px' }}>Hi, are you open on Sunday? Do you have outdoor seating for 6?</p>
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '4px' }}>
                <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '12px', color: '#999' }}>10:42 AM</span>
              </div>
            </div>
          </div>
          {/* Vera reply */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '8px' }}>
            <div style={{ borderRadius: '12px', borderTopRightRadius: '3px', maxWidth: 280, padding: '12px 14px 6px', background: '#dcf8c6', boxShadow: '0 1px 2px rgba(0,0,0,0.04)' }}>
              <p style={{ fontFamily: "'Inter',sans-serif", fontSize: '15px', color: '#111', margin: 0, lineHeight: '22px' }}>Yes, we're open Sunday 10 AM – 10 PM! We have outdoor patio seating. Shall I book a table?</p>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '3px', marginTop: '4px' }}>
                <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '12px', color: '#999' }}>10:42 AM</span>
                <BlueTick />
              </div>
            </div>
          </div>
          {/* Customer reply */}
          <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: '8px' }}>
            <div style={{ borderRadius: '12px', borderTopLeftRadius: '3px', maxWidth: 280, padding: '12px 14px 6px', background: '#fff', boxShadow: '0 1px 2px rgba(0,0,0,0.06)' }}>
              <p style={{ fontFamily: "'Inter',sans-serif", fontSize: '15px', color: '#111', margin: 0, lineHeight: '22px' }}>Yes please! Sunday 7 PM</p>
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '4px' }}>
                <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '12px', color: '#999' }}>10:43 AM</span>
              </div>
            </div>
          </div>
          {/* Vera confirmation */}
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <div style={{ borderRadius: '12px', borderTopRightRadius: '3px', maxWidth: 280, padding: '12px 14px 6px', background: '#dcf8c6', boxShadow: '0 1px 2px rgba(0,0,0,0.04)' }}>
              <p style={{ fontFamily: "'Inter',sans-serif", fontSize: '15px', color: '#111', margin: 0, lineHeight: '22px' }}>Done! Table for 6, Sunday 7 PM, outdoor patio. See you then!</p>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '3px', marginTop: '4px' }}>
                <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '12px', color: '#999' }}>10:43 AM</span>
                <BlueTick />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Google Q&A Card */}
      <div style={{ position: 'absolute', borderRadius: '20px', top: 30, right: 45, width: 270, background: '#fff', padding: '20px 22px', boxShadow: '0 16px 44px rgba(0,0,0,0.08), 0 0 0 1px rgba(0,0,0,0.04)', zIndex: 3 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
          <GoogleIconCS size={22} />
          <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '17px', color: '#111', fontWeight: 700 }}>Google Q&A</span>
        </div>
        <p style={{ fontFamily: "'Inter',sans-serif", fontSize: '14px', color: '#444', margin: 0, marginBottom: '12px', lineHeight: '21px' }}>
          <span style={{ fontWeight: 700, color: '#111' }}>Q:</span> Do you have gluten-free options?
        </p>
        <div style={{ borderRadius: '10px', padding: '12px 14px', background: '#f0fdf4', borderLeft: '3px solid #10b981' }}>
          <p style={{ fontFamily: "'Inter',sans-serif", fontSize: '14px', color: '#333', margin: 0, lineHeight: '21px' }}>
            <span style={{ fontWeight: 700, color: '#10b981' }}>A (Vera):</span> Yes! 12 items including pasta, pizza, and desserts.
          </p>
        </div>
      </div>

      {/* Store Manager Stats */}
      <div style={{ position: 'absolute', borderRadius: '20px', bottom: 45, right: 45, width: 300, background: '#fff', padding: '22px 24px', boxShadow: '0 20px 52px rgba(0,0,0,0.08), 0 0 0 1px rgba(0,0,0,0.04)', zIndex: 4 }}>
        <h4 style={{ fontFamily: "'Inter',sans-serif", fontSize: '13px', margin: 0, marginBottom: '16px', fontWeight: 700, color: '#10b981', letterSpacing: '0.8px' }}>STORE MANAGER STATS</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {[
            { label: 'Questions answered', value: '847', color: '#111' },
            { label: 'Avg response time', value: '8 sec', color: '#111' },
            { label: 'Bookings made', value: '126', color: '#111' },
            { label: 'Escalated to you', value: '3%', color: '#10b981' },
          ].map(item => (
            <div key={item.label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: 10, borderBottom: '1px solid #f3f3f3' }}>
              <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '15px', color: '#444' }}>{item.label}</span>
              <span style={{ fontFamily: "'Inter',sans-serif", fontSize: '15px', color: item.color, fontWeight: 700 }}>{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════
   Main VeraShowcase Component
   ═══════════════════════════════════════════════════════ */

const panelVisuals = [
  <ReviewManagementVisual key="review" />,
  <VoiceVisual key="voice" />,
  <PhotoEnhancementVisual key="photo" />,
  <ProfileOptimizationVisual key="profile" />,
  <LeadCaptureVisual key="lead" />,
  <AISearchRankingVisual key="rank" />,
  <CustomerSupportVisual key="support" />,
];

export default function VeraShowcase() {
  const [headerRevealed, setHeaderRevealed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHeaderRevealed(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="vera-showcase" style={{ background: '#F7F5F0' }}>
      {/* Section title */}
      <div
        style={{
          width: '100%',
          background: '#F7F5F0',
          textAlign: 'center',
          transform: headerRevealed ? 'translateY(0)' : 'translateY(40px)',
          opacity: headerRevealed ? 1 : 0,
          transition: 'all 0.7s ease-out',
        }}
      >
        <div style={{ maxWidth: '64rem', margin: '0 auto', padding: '0 1rem' }}>
          <div style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '2.5px', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '1rem' }}>Feature Deep Dive</div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: 'clamp(1.8rem, 4vw, 2.6rem)', fontWeight: 900, lineHeight: 1.2, color: 'var(--text)', margin: 0 }}>
            What <em style={{ fontStyle: 'italic', color: 'var(--accent)' }}>Vera</em> actually does
          </h2>
        </div>
      </div>

      {/* Panels */}
      <div>
        {panelData.map((panel, i) => (
          <section
            key={i}
            className="showcase-fold"
            style={{ background: i % 2 === 1 ? '#EDE9E0' : '#F7F5F0' }}
          >
            <div className="showcase-fold-inner">
              {/* LEFT: Text content */}
              <div className="showcase-text">
                <div>
                  <h3>
                    <span>{panel.titleBold}</span>
                    {panel.titleRest}
                  </h3>
                  <p className="showcase-desc">{panel.desc}</p>
                  <span className="showcase-kpi">{panel.kpi}</span>
                </div>
                <div className="showcase-counter">
                  <span className="counter-current">{String(i + 1).padStart(2, '0')}</span>
                  <span className="counter-sep">/</span>
                  <span className="counter-total">{String(TOTAL_PANELS).padStart(2, '0')}</span>
                </div>
              </div>

              {/* RIGHT: Visual */}
              <div className="showcase-visual">
                <div className="showcase-visual-inner">
                  {panelVisuals[i]}
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
