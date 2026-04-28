// ApproachPage
const ApproachPage = () => (
  <>
    <section style={ap.hero}>
      <div style={ap.heroInner}>
        <div style={ap.eyebrow}><span style={ap.bar} />Approach</div>
        <h1 style={ap.h1}>We teach people.<br/><span style={{color:'#FFCB00'}}>The dog follows.</span></h1>
        <p style={ap.sub}>The handler is the variable. Get clear, consistent, and timely — and the dog's behaviour sorts itself out.</p>
      </div>
    </section>
    <section style={ap.body}>
      <div style={ap.inner}>
        <div style={ap.grid}>
          {[
            ['01','Consult','We meet your dog in person. We watch you both, ask questions, and give you a straight answer about what needs to happen next. No sales pitch, no canned program.'],
            ['02','Foundation','Six weeks of structured obedience. Three sessions a week. You handle — we coach. By the end you have a dog that reliably heels, sits, downs, places, and recalls on-leash in a distracted environment.'],
            ['03','Proofing','We move training out of the quiet room. Parks. Streets. Other dogs. Strangers. If it doesn\'t hold up with distractions, it doesn\'t hold up.'],
            ['04','Maintain','A trained dog stays trained because the handler keeps working. Monthly tune-ups catch drift early. Problems get handled before they become patterns.'],
          ].map(([n,t,d])=>(
            <div key={n} style={ap.step}>
              <div style={ap.stepNum}>{n}</div>
              <div>
                <div style={ap.stepT}>{t}</div>
                <div style={ap.stepD}>{d}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    <section style={ap.principles}>
      <div style={ap.inner}>
        <div style={ap.eyebrowL}>What we believe</div>
        <h2 style={ap.h2}>Principles</h2>
        <div style={ap.pGrid}>
          {[
            ['Clarity before correction','A dog can\'t get it right if it doesn\'t know what "right" is. Teach first, proof second, correct third.'],
            ['Structure is kindness','A dog with rules and a job is a calm dog. Freedom is earned through reliability, not given by default.'],
            ['The handler handles','We don\'t train your dog for you. We build the skill in you. A trained dog with an untrained handler regresses in a week.'],
            ['Real-world or nothing','If it only works in the training yard, it doesn\'t work. Every drill graduates into the environment you actually live in.'],
          ].map(([t,d])=>(
            <div key={t} style={ap.pItem}>
              <div style={ap.pT}>{t}</div>
              <div style={ap.pD}>{d}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  </>
);
const ap = {
  hero: { background: '#0A0A0A', color: '#fff', padding: '96px 40px' },
  heroInner: { maxWidth: 1200, margin: '0 auto' },
  eyebrow: { fontFamily: 'Barlow, sans-serif', fontSize: 13, fontWeight: 500, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#FFCB00', display: 'inline-flex', alignItems: 'center', marginBottom: 24 },
  bar: { display: 'inline-block', width: 32, height: 2, background: '#FFCB00', marginRight: 14 },
  h1: { fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 88, lineHeight: 0.95, letterSpacing: '-0.01em', textTransform: 'uppercase', margin: '0 0 20px' },
  sub: { fontFamily: 'Barlow, sans-serif', fontSize: 19, lineHeight: 1.55, color: 'rgba(255,255,255,0.75)', maxWidth: 640, margin: 0 },
  body: { background: '#fff', padding: '96px 40px' },
  inner: { maxWidth: 1100, margin: '0 auto' },
  grid: { display: 'flex', flexDirection: 'column', gap: 48 },
  step: { display: 'grid', gridTemplateColumns: '120px 1fr', gap: 32, alignItems: 'start', paddingBottom: 48, borderBottom: '1px solid #E6E6E1' },
  stepNum: { fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 88, color: '#FFCB00', lineHeight: 1 },
  stepT: { fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800, fontSize: 32, textTransform: 'uppercase', letterSpacing: '0', marginBottom: 12, color: '#0A0A0A' },
  stepD: { fontFamily: 'Barlow, sans-serif', fontSize: 17, lineHeight: 1.6, color: '#4A4A44' },
  principles: { background: '#FAFAF8', padding: '96px 40px' },
  eyebrowL: { fontFamily: 'Barlow, sans-serif', fontSize: 13, fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#6B6B64', marginBottom: 14 },
  h2: { fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 56, lineHeight: 1, textTransform: 'uppercase', margin: '0 0 40px' },
  pGrid: { display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 32 },
  pItem: { borderLeft: '3px solid #FFCB00', paddingLeft: 20 },
  pT: { fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800, fontSize: 22, textTransform: 'uppercase', color: '#0A0A0A', marginBottom: 8 },
  pD: { fontFamily: 'Barlow, sans-serif', fontSize: 15, lineHeight: 1.6, color: '#4A4A44' },
};
Object.assign(window, { ApproachPage });
