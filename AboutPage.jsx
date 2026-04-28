// AboutPage
const AboutPage = ({ onBook }) => (
  <>
    <section style={ab.hero}>
      <div style={ab.heroInner}>
        <div style={ab.eyebrow}><span style={ab.bar} />About</div>
        <h1 style={ab.h1}>Fifteen years.<br/>Hundreds of dogs.</h1>
        <p style={ab.sub}>SafeK9 is a small training operation built on a single idea — that reliability comes from consistency, not gimmicks.</p>
      </div>
      <img src="../assets/hero-dog.jpg" alt="" style={ab.heroImg} />
      <div style={ab.heroGrad} />
    </section>
    <section style={ab.body}>
      <div style={ab.inner}>
        <div style={ab.bioWrap}>
          <div>
            <div style={ab.eyebrowL}>Who we are</div>
            <h2 style={ab.h2}>Built for working breeds.<br/>Useful for every dog.</h2>
          </div>
          <div style={ab.bioText}>
            <p>SafeK9 started with German Shepherds and Malinois — dogs that don't forgive inconsistent handling. The methodology we built for them turned out to work just as well for the family Labrador, the rescue mix, and the puppy that hasn't been spoiled yet.</p>
            <p>We don't promise miracles. We promise a clear plan, consistent coaching, and a dog you can actually live with.</p>
            <p><b>Placeholder bio.</b> This is where the trainer's story, credentials, and background go. Share yours and I'll write it in.</p>
          </div>
        </div>
        <div style={ab.stats}>
          <AStat num="15+" label="Years training" />
          <AStat num="400+" label="Dogs trained" />
          <AStat num="6–12wk" label="Typical program" />
          <AStat num="24h" label="Reply time" />
        </div>
      </div>
    </section>
    <section style={ab.creds}>
      <div style={ab.inner}>
        <div style={ab.eyebrowL} style={{color:'#FFCB00'}}>Credentials</div>
        <h2 style={{...ab.h2, color:'#fff'}}>Standards we hold.</h2>
        <div style={ab.credGrid}>
          {[
            ['Certifications','Placeholder — list IACP, CCPDT, NADD, or any other credentials here.'],
            ['Experience','Placeholder — police/military K9, sport titles (IPO/IGP), years in behavioural work.'],
            ['Methodology','Balanced training. Clarity before correction. Marker-based with structured corrections when foundation is solid.'],
            ['Commitments','No group puppy mills. No magic-wand claims. No training dogs we can\'t place safely.'],
          ].map(([t,d])=>(
            <div key={t} style={ab.credItem}>
              <div style={ab.credT}>{t}</div>
              <div style={ab.credD}>{d}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
    <section style={ab.cta}>
      <div style={ab.ctaInner}>
        <h2 style={{...ab.h2, margin:0}}>Let's meet your dog.</h2>
        <button onClick={onBook} style={ab.btn}>Book consultation →</button>
      </div>
    </section>
  </>
);
const AStat = ({ num, label }) => (
  <div style={ab.statItem}>
    <div style={ab.statNum}>{num}</div>
    <div style={ab.statLbl}>{label}</div>
  </div>
);
const ab = {
  hero: { background: '#0A0A0A', color: '#fff', padding: '96px 40px', position: 'relative', overflow: 'hidden' },
  heroInner: { maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 2 },
  eyebrow: { fontFamily: 'Barlow, sans-serif', fontSize: 13, fontWeight: 500, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#FFCB00', display: 'inline-flex', alignItems: 'center', marginBottom: 24 },
  bar: { display: 'inline-block', width: 32, height: 2, background: '#FFCB00', marginRight: 14 },
  h1: { fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 88, lineHeight: 0.95, letterSpacing: '-0.01em', textTransform: 'uppercase', margin: '0 0 20px' },
  sub: { fontFamily: 'Barlow, sans-serif', fontSize: 19, lineHeight: 1.55, color: 'rgba(255,255,255,0.75)', maxWidth: 560, margin: 0 },
  heroImg: { position: 'absolute', right: 0, top: 0, bottom: 0, width: '42%', objectFit: 'cover', opacity: 0.5, zIndex: 1, filter: 'grayscale(0.3)', maskImage: 'linear-gradient(to left, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 100%)', WebkitMaskImage: 'linear-gradient(to left, rgba(0,0,0,1) 30%, rgba(0,0,0,0) 100%)' },
  heroGrad: { position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none', background: 'linear-gradient(to right, #0A0A0A 45%, rgba(10,10,10,0.5) 75%, rgba(10,10,10,0.2) 100%)' },
  body: { background: '#fff', padding: '96px 40px' },
  inner: { maxWidth: 1100, margin: '0 auto' },
  bioWrap: { display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 56, marginBottom: 72 },
  eyebrowL: { fontFamily: 'Barlow, sans-serif', fontSize: 13, fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#6B6B64', marginBottom: 14 },
  h2: { fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 48, lineHeight: 1, textTransform: 'uppercase', margin: 0 },
  bioText: { fontFamily: 'Barlow, sans-serif', fontSize: 17, lineHeight: 1.65, color: '#2E2E2A' },
  stats: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24, paddingTop: 40, borderTop: '1px solid #E6E6E1' },
  statItem: {},
  statNum: { fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 56, color: '#0A0A0A', lineHeight: 1 },
  statLbl: { fontFamily: 'Barlow, sans-serif', fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#6B6B64', marginTop: 6 },
  creds: { background: '#0A0A0A', color: '#fff', padding: '96px 40px' },
  credGrid: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 32, marginTop: 40 },
  credItem: { borderTop: '2px solid #FFCB00', paddingTop: 18 },
  credT: { fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800, fontSize: 22, textTransform: 'uppercase', color: '#fff', marginBottom: 8 },
  credD: { fontFamily: 'Barlow, sans-serif', fontSize: 15, lineHeight: 1.6, color: 'rgba(255,255,255,0.7)' },
  cta: { background: '#FFCB00', padding: '72px 40px' },
  ctaInner: { maxWidth: 1100, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' },
  btn: { background: '#0A0A0A', color: '#fff', border: 0, padding: '16px 28px', borderRadius: 4, cursor: 'pointer', fontFamily: 'Barlow, sans-serif', fontWeight: 700, fontSize: 14, letterSpacing: '0.1em', textTransform: 'uppercase' },
};
Object.assign(window, { AboutPage });
