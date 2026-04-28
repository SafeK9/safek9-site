// ProgramsPage — detailed list
const PROGS = [
  { tag:'Foundation', title:'Obedience I', weeks:'6 weeks · 3× weekly', price:'From $1,200', desc:"Heel, sit, down, place, recall. Leash manners. House rules. Built on clarity and consistency.", incl:['Initial evaluation','18 handler-led sessions','Take-home drills','6-month check-in'] },
  { tag:'Advanced', title:'Off-Leash Reliability', weeks:'8 weeks · 3× weekly', price:'From $1,800', desc:'Distraction-proof obedience away from the leash. Parks, streets, trailheads.', incl:['Prerequisite: Obedience I or equivalent','24 proofing sessions','E-collar conditioning','Location-based drills'], featured:true },
  { tag:'Working Dog', title:'Personal Protection', weeks:'12+ weeks', price:'By assessment', desc:'Structured protection work for handlers with a proven foundation. Vetted breeds only.', incl:['Temperament evaluation required','Progressive bite-work curriculum','Handler certification','Ongoing maintenance'] },
  { tag:'Board & Train', title:'Board & Train', weeks:'2–4 weeks', price:'From $2,400/wk', desc:'Your dog stays with us. Intensive daily training. You train at handoff.', incl:['Daily training + care','Video updates','2-day handoff training','30-day follow-up'] },
  { tag:'1:1', title:'Private Coaching', weeks:'Per session', price:'$180/hr', desc:'Work directly with a trainer on your specific situation. Home visits available.', incl:['In-home or on-location','Custom program','Family included','Flexible scheduling'] },
  { tag:'Puppy', title:'Puppy Foundation', weeks:'4 weeks · 2× weekly', price:'From $600', desc:'Socialisation, crate, toilet, leash intro, name recognition. For dogs under 16 weeks.', incl:['8 group sessions','Socialisation framework','Crate & house training plan','Foundation for Obedience I'] },
];

const ProgramsPage = ({ onBook }) => (
  <>
    <section style={pp.hero}>
      <div style={pp.heroInner}>
        <div style={pp.eyebrow}><span style={pp.bar} />Programs</div>
        <h1 style={pp.h1}>Pick the program<br/>that fits your dog.</h1>
        <p style={pp.sub}>Every program starts with a consultation. We'll tell you straight whether you're in the right place — and what your dog needs first.</p>
      </div>
    </section>
    <section style={pp.list}>
      <div style={pp.inner}>
        {PROGS.map(p => (
          <article key={p.title} style={{ ...pp.card, ...(p.featured ? pp.cardFeat : {}) }}>
            <div style={{ flex: '0 0 auto' }}>
              <div style={{ ...pp.cardTag, color: p.featured ? 'rgba(10,10,10,0.7)' : '#6B6B64' }}>{p.tag}</div>
              <h2 style={{ ...pp.cardTitle, color: p.featured ? '#0A0A0A' : '#0A0A0A' }}>{p.title}</h2>
              <div style={pp.meta}>
                <span style={pp.metaItem}>{p.weeks}</span>
                <span style={pp.metaDot}>·</span>
                <span style={pp.metaItem}>{p.price}</span>
              </div>
              <p style={{ ...pp.cardDesc, color: p.featured ? 'rgba(10,10,10,0.85)' : '#4A4A44' }}>{p.desc}</p>
            </div>
            <div style={pp.inclBlock}>
              <div style={{ ...pp.inclTitle, color: p.featured ? 'rgba(10,10,10,0.7)' : '#6B6B64' }}>Includes</div>
              <ul style={pp.inclList}>
                {p.incl.map(i => <li key={i} style={{...pp.inclItem, color: p.featured ? '#0A0A0A' : '#2E2E2A'}}><span style={{ color: p.featured ? '#0A0A0A' : '#FFCB00', marginRight: 8 }}>▸</span>{i}</li>)}
              </ul>
              <button onClick={onBook} style={{ ...pp.bookBtn, background: p.featured ? '#0A0A0A' : '#FFCB00', color: p.featured ? '#FFCB00' : '#0A0A0A' }}>Book a consultation →</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  </>
);
const pp = {
  hero: { background: '#0A0A0A', color: '#fff', padding: '96px 40px' },
  heroInner: { maxWidth: 1200, margin: '0 auto' },
  eyebrow: { fontFamily: 'Barlow, sans-serif', fontSize: 13, fontWeight: 500, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#FFCB00', display: 'inline-flex', alignItems: 'center', marginBottom: 24 },
  bar: { display: 'inline-block', width: 32, height: 2, background: '#FFCB00', marginRight: 14 },
  h1: { fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 88, lineHeight: 0.95, letterSpacing: '-0.01em', textTransform: 'uppercase', margin: '0 0 20px' },
  sub: { fontFamily: 'Barlow, sans-serif', fontSize: 19, lineHeight: 1.55, color: 'rgba(255,255,255,0.75)', maxWidth: 640, margin: 0 },
  list: { background: '#fff', padding: '80px 40px' },
  inner: { maxWidth: 1100, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 16 },
  card: { display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 48, border: '1px solid #E6E6E1', borderRadius: 6, padding: '36px 40px', background: '#fff' },
  cardFeat: { background: '#FFCB00', border: '1px solid #FFCB00' },
  cardTag: { fontFamily: 'Barlow, sans-serif', fontSize: 11, fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', marginBottom: 12 },
  cardTitle: { fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 40, lineHeight: 1, textTransform: 'uppercase', margin: '0 0 10px' },
  meta: { fontFamily: 'Barlow, sans-serif', fontSize: 14, color: '#6B6B64', marginBottom: 16, display: 'flex', gap: 8, alignItems: 'center' },
  metaItem: {},
  metaDot: { color: '#CFCFC8' },
  cardDesc: { fontFamily: 'Barlow, sans-serif', fontSize: 16, lineHeight: 1.55, margin: 0 },
  inclBlock: { display: 'flex', flexDirection: 'column', gap: 14 },
  inclTitle: { fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800, fontSize: 13, letterSpacing: '0.12em', textTransform: 'uppercase' },
  inclList: { listStyle: 'none', padding: 0, margin: 0, flex: 1 },
  inclItem: { fontFamily: 'Barlow, sans-serif', fontSize: 14, padding: '4px 0', lineHeight: 1.4 },
  bookBtn: { alignSelf: 'flex-start', border: 0, padding: '13px 22px', borderRadius: 4, cursor: 'pointer', fontFamily: 'Barlow, sans-serif', fontWeight: 700, fontSize: 13, letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: 8 },
};
Object.assign(window, { ProgramsPage });
