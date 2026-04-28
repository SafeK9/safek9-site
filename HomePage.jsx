// HomePage
const HomePage = ({ nav, onBook }) => (
  <>
    {/* HERO */}
    <section style={hp.hero}>
      <div style={hp.heroInner}>
        <div style={hp.eyebrow}><span style={hp.bar} />Teaching People <span style={{color:'#FFCB00',margin:'0 8px'}}>|</span> Training Dogs</div>
        <h1 style={hp.h1}>Train <span style={{color:'#FFCB00'}}>with</span><br/>purpose.</h1>
        <p style={hp.sub}>Structured obedience and working-dog programs. Six-week foundations. Private coaching. Every owner leaves with a plan — and a dog that follows it.</p>
        <div style={hp.ctas}>
          <button onClick={onBook} style={hp.primary}>Book a consultation</button>
          <button onClick={() => nav('programs')} style={hp.ghost}>See programs →</button>
        </div>
        <div style={hp.stats}>
          <HStat num="15+" label="Years training" />
          <HStat num="400+" label="Dogs trained" />
          <HStat num="6wk" label="Foundation program" />
        </div>
      </div>
      <img src="../assets/hero-dog.jpg" alt="" style={hp.heroImg} />
      <div style={hp.heroGrad} />
    </section>

    {/* PROGRAMS PREVIEW */}
    <section style={hp.section}>
      <div style={hp.inner}>
        <div style={hp.head}>
          <div style={hp.eyebrowLight}>Programs</div>
          <h2 style={hp.h2}>Every program starts with obedience.</h2>
          <p style={hp.sectionSub}>Nothing replaces foundation. Advanced work — protection, off-leash freedom, behavioural rehabilitation — only holds up on a disciplined base.</p>
        </div>
        <div style={hp.progGrid}>
          <ProgCard tag="Foundation" title="Obedience I" weeks="6 weeks" desc="Heel, sit, down, place, recall. Leash manners. House rules."/>
          <ProgCard tag="Advanced" title="Off-Leash Reliability" weeks="8 weeks" desc="Distraction-proof obedience away from the leash. Real-world drills." featured/>
          <ProgCard tag="Working Dog" title="Personal Protection" weeks="12+ weeks" desc="Structured protection work for handlers with a proven foundation."/>
          <ProgCard tag="1:1" title="Private Coaching" weeks="Per session" desc="Work directly with a trainer. Home visits available."/>
        </div>
        <div style={{ textAlign: 'center', marginTop: 40 }}>
          <button onClick={() => nav('programs')} style={hp.linkBtn}>See all programs →</button>
        </div>
      </div>
    </section>

    {/* APPROACH */}
    <section style={{ ...hp.section, background: '#0A0A0A', color: '#fff' }}>
      <div style={hp.inner}>
        <div style={{ ...hp.head, maxWidth: 680 }}>
          <div style={{ ...hp.eyebrowLight, color: '#FFCB00', display: 'inline-flex', alignItems: 'center' }}>
            <span style={hp.bar} />Approach
          </div>
          <h2 style={{ ...hp.h2, color: '#fff' }}>Clear. Consistent.<br/><span style={{color:'#FFCB00'}}>Repeatable.</span></h2>
          <p style={{ ...hp.sectionSub, color: 'rgba(255,255,255,0.7)' }}>We teach people to handle their dogs. The dog gets reliable because the handler is reliable.</p>
        </div>
        <div style={hp.steps}>
          {[
            ['01','Consult','We meet your dog. We watch, ask questions, plan. One hour. No sales pitch.'],
            ['02','Foundation','Six weeks of structured obedience. You handle; we coach.'],
            ['03','Proofing','Real-world distractions. Parks, streets, other dogs.'],
            ['04','Maintain','Monthly tune-ups. Problems caught early. Reliability for life.'],
          ].map(([n,t,d]) => (
            <div key={n} style={hp.step}>
              <div style={hp.stepNum}>{n}</div>
              <div style={hp.stepT}>{t}</div>
              <div style={hp.stepD}>{d}</div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* TESTIMONIALS */}
    <section style={{ ...hp.section, background: '#FAFAF8' }}>
      <div style={hp.inner}>
        <div style={{ ...hp.eyebrowLight, textAlign: 'center', marginBottom: 36 }}>From handlers</div>
        <div style={hp.quoteGrid}>
          {[
            ["Six weeks in and Ranger is a different dog. We're a different household.","Alex M.","Ranger · German Shepherd, 2yr"],
            ["They taught me how to handle her. That's the part nobody else got right.","Priya D.","Juno · Malinois, 14mo"],
            ["Off-leash in the park. I didn't think we'd get there. We got there.","Marcus T.","Bear · Shepherd mix, 3yr"],
          ].map(([q,n,d],i)=>(
            <figure key={i} style={hp.quoteCard}>
              <div style={hp.quoteMark}>&ldquo;</div>
              <blockquote style={hp.quote}>{q}</blockquote>
              <figcaption style={hp.quoteCap}>
                <div style={hp.quoteName}>{n}</div>
                <div style={hp.quoteDog}>{d}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>

    {/* CTA */}
    <section style={{ background: '#0A0A0A', padding: '72px 40px' }}>
      <div style={hp.ctaBlock}>
        <div>
          <div style={{ color: '#FFCB00', fontFamily: 'Barlow, sans-serif', fontSize: 12, letterSpacing: '0.16em', textTransform: 'uppercase', fontWeight: 600, marginBottom: 8 }}>Ready to start</div>
          <div style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 44, textTransform: 'uppercase', color: '#fff', lineHeight: 1 }}>Build the dog you need.</div>
          <div style={{ color: 'rgba(255,255,255,0.7)', fontFamily: 'Barlow, sans-serif', fontSize: 15, marginTop: 8 }}>Consultations typically booked two weeks out.</div>
        </div>
        <button onClick={onBook} style={{ ...hp.primary, whiteSpace: 'nowrap' }}>Book consultation →</button>
      </div>
    </section>
  </>
);
const HStat = ({ num, label }) => (
  <div>
    <div style={{ fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 48, lineHeight: 1, color: '#FFCB00' }}>{num}</div>
    <div style={{ fontFamily: 'Barlow, sans-serif', fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.6)', marginTop: 4 }}>{label}</div>
  </div>
);
const ProgCard = ({ tag, title, weeks, desc, featured }) => {
  const cs = featured ? { background: '#FFCB00', borderColor: '#FFCB00' } : {};
  const tc = featured ? { color: '#0A0A0A' } : {};
  return (
    <article style={{ ...hp.pCard, ...cs }}>
      <div style={{ ...hp.pTag, color: featured ? 'rgba(10,10,10,0.7)' : '#6B6B64' }}>{tag}</div>
      <h3 style={{ ...hp.pTitle, ...tc }}>{title}</h3>
      <div style={{ ...hp.pWeeks, color: featured ? 'rgba(10,10,10,0.7)' : '#6B6B64' }}>{weeks}</div>
      <p style={{ ...hp.pDesc, color: featured ? 'rgba(10,10,10,0.85)' : '#4A4A44' }}>{desc}</p>
    </article>
  );
};
const hp = {
  hero: { background: '#0A0A0A', color: '#fff', position: 'relative', overflow: 'hidden' },
  heroInner: { maxWidth: 1200, margin: '0 auto', padding: '110px 40px 100px', position: 'relative', zIndex: 2 },
  eyebrow: { fontFamily: 'Barlow, sans-serif', fontSize: 13, fontWeight: 500, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.8)', display: 'inline-flex', alignItems: 'center', marginBottom: 32 },
  bar: { display: 'inline-block', width: 32, height: 2, background: '#FFCB00', marginRight: 14 },
  h1: { fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 128, lineHeight: 0.92, letterSpacing: '-0.015em', textTransform: 'uppercase', margin: '0 0 28px' },
  sub: { fontFamily: 'Barlow, sans-serif', fontSize: 19, lineHeight: 1.55, color: 'rgba(255,255,255,0.78)', maxWidth: 560, margin: '0 0 36px' },
  ctas: { display: 'flex', gap: 14, marginBottom: 72, flexWrap: 'wrap' },
  primary: { background: '#FFCB00', color: '#0A0A0A', border: 0, padding: '16px 28px', borderRadius: 4, cursor: 'pointer', fontFamily: 'Barlow, sans-serif', fontWeight: 700, fontSize: 14, letterSpacing: '0.1em', textTransform: 'uppercase' },
  ghost: { background: 'transparent', color: '#fff', border: '2px solid rgba(255,255,255,0.25)', padding: '14px 24px', borderRadius: 4, cursor: 'pointer', fontFamily: 'Barlow, sans-serif', fontWeight: 600, fontSize: 14, letterSpacing: '0.1em', textTransform: 'uppercase' },
  stats: { display: 'flex', gap: 56, paddingTop: 32, borderTop: '1px solid rgba(255,255,255,0.1)' },
  heroImg: { position: 'absolute', right: 0, top: 0, bottom: 0, width: '46%', objectFit: 'cover', objectPosition: 'center top', opacity: 0.6, zIndex: 1, filter: 'grayscale(0.3) contrast(1.05)', maskImage: 'linear-gradient(to left, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 100%)', WebkitMaskImage: 'linear-gradient(to left, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 100%)' },
  heroGrad: { position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none', background: 'linear-gradient(to right, #0A0A0A 40%, rgba(10,10,10,0.65) 70%, rgba(10,10,10,0.3) 100%)' },

  section: { background: '#fff', padding: '96px 40px' },
  inner: { maxWidth: 1200, margin: '0 auto' },
  head: { maxWidth: 640, marginBottom: 56 },
  eyebrowLight: { fontFamily: 'Barlow, sans-serif', fontSize: 13, fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#6B6B64', marginBottom: 16 },
  h2: { fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 56, lineHeight: 1, textTransform: 'uppercase', letterSpacing: '-0.005em', margin: '0 0 16px', color: '#0A0A0A' },
  sectionSub: { fontFamily: 'Barlow, sans-serif', fontSize: 18, lineHeight: 1.55, color: '#4A4A44', margin: 0 },
  progGrid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 },
  pCard: { background: '#fff', border: '1px solid #E6E6E1', borderRadius: 4, padding: 24 },
  pTag: { fontFamily: 'Barlow, sans-serif', fontSize: 11, fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 16 },
  pTitle: { fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800, fontSize: 26, lineHeight: 1.05, textTransform: 'uppercase', color: '#0A0A0A', margin: '0 0 4px' },
  pWeeks: { fontFamily: 'Barlow, sans-serif', fontSize: 13, marginBottom: 12 },
  pDesc: { fontFamily: 'Barlow, sans-serif', fontSize: 14, lineHeight: 1.55, margin: 0 },
  linkBtn: { background: 'transparent', border: 0, fontFamily: 'Barlow, sans-serif', fontWeight: 700, fontSize: 14, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#0A0A0A', borderBottom: '2px solid #FFCB00', paddingBottom: 2, cursor: 'pointer' },

  steps: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24, borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 32 },
  step: {},
  stepNum: { fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 56, color: '#FFCB00', lineHeight: 1, marginBottom: 16 },
  stepT: { fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800, fontSize: 22, textTransform: 'uppercase', letterSpacing: '0.02em', marginBottom: 8 },
  stepD: { fontFamily: 'Barlow, sans-serif', fontSize: 14, lineHeight: 1.55, color: 'rgba(255,255,255,0.7)' },

  quoteGrid: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 },
  quoteCard: { background: '#fff', border: '1px solid #E6E6E1', borderRadius: 4, padding: '32px 28px 28px', margin: 0 },
  quoteMark: { fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 72, lineHeight: 0.6, color: '#FFCB00', marginBottom: 8 },
  quote: { fontFamily: 'Barlow, sans-serif', fontSize: 19, lineHeight: 1.5, color: '#0A0A0A', margin: '0 0 24px', fontWeight: 500 },
  quoteCap: { borderTop: '1px solid #E6E6E1', paddingTop: 14 },
  quoteName: { fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800, fontSize: 15, textTransform: 'uppercase', letterSpacing: '0.06em' },
  quoteDog: { fontFamily: 'Barlow, sans-serif', fontSize: 13, color: '#6B6B64', marginTop: 2 },

  ctaBlock: { maxWidth: 1200, margin: '0 auto', background: '#1A1A18', padding: '48px', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, border: '1px solid rgba(255,255,255,0.08)' },
};
Object.assign(window, { HomePage });
