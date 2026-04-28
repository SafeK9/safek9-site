// ContactPage
const ContactPage = () => {
  const [form, setForm] = React.useState({ name:'', email:'', dog:'', message:'' });
  const [sent, setSent] = React.useState(false);
  const upd = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const submit = (e) => { e.preventDefault(); setSent(true); };
  return (
    <>
      <section style={cp.hero}>
        <div style={cp.heroInner}>
          <div style={cp.eyebrow}><span style={cp.bar} />Contact</div>
          <h1 style={cp.h1}>Tell us about<br/>your dog.</h1>
          <p style={cp.sub}>We reply within 24 hours. No canned responses — you'll hear back from a trainer.</p>
        </div>
      </section>
      <section style={cp.body}>
        <div style={cp.inner}>
          <div style={cp.grid}>
            <div style={cp.left}>
              <div style={cp.block}>
                <div style={cp.bT}>Email</div>
                <a href="mailto:hello@safek9.com" style={cp.bL}>hello@safek9.com</a>
              </div>
              <div style={cp.block}>
                <div style={cp.bT}>Phone / WhatsApp</div>
                <a href="tel:+15550000000" style={cp.bL}>+1 (555) 000-0000</a>
                <div style={cp.bNote}>Placeholder — replace with real contact info.</div>
              </div>
              <div style={cp.block}>
                <div style={cp.bT}>Hours</div>
                <div style={cp.bV}>Mon – Fri · 8am – 6pm<br/>Sat · 9am – 2pm<br/>Sun · closed</div>
              </div>
              <div style={cp.block}>
                <div style={cp.bT}>Service area</div>
                <div style={cp.bV}>Placeholder — city/region. In-home visits within 30 miles.</div>
              </div>
            </div>
            <div style={cp.right}>
              {!sent ? (
                <form onSubmit={submit} style={cp.form}>
                  <div style={cp.fTitle}>Send a message</div>
                  <Field label="Your name" value={form.name} onChange={upd('name')} required />
                  <Field label="Email" type="email" value={form.email} onChange={upd('email')} required />
                  <Field label="Dog's name & breed" value={form.dog} onChange={upd('dog')} />
                  <label style={{ display:'flex', flexDirection:'column', gap:6 }}>
                    <span style={cp.lbl}>What are you working on?</span>
                    <textarea rows="5" value={form.message} onChange={upd('message')} style={{...cp.input, resize:'vertical',fontFamily:'Barlow, sans-serif'}} placeholder="Pulling on leash, reactivity, recall, off-leash, general training..."/>
                  </label>
                  <button type="submit" style={cp.submit}>Send message →</button>
                </form>
              ) : (
                <div style={{...cp.form, alignItems:'center', textAlign:'center'}}>
                  <div style={cp.check}>✓</div>
                  <div style={cp.fTitle}>Got it. Thank you.</div>
                  <p style={{fontFamily:'Barlow, sans-serif', color:'#4A4A44', margin:0}}>We'll reply to <b>{form.email}</b> within 24 hours.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
const Field = ({ label, ...props }) => (
  <label style={{ display:'flex', flexDirection:'column', gap:6 }}>
    <span style={cp.lbl}>{label}</span>
    <input style={cp.input} {...props} />
  </label>
);
const cp = {
  hero: { background: '#0A0A0A', color: '#fff', padding: '96px 40px' },
  heroInner: { maxWidth: 1200, margin: '0 auto' },
  eyebrow: { fontFamily: 'Barlow, sans-serif', fontSize: 13, fontWeight: 500, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#FFCB00', display: 'inline-flex', alignItems: 'center', marginBottom: 24 },
  bar: { display: 'inline-block', width: 32, height: 2, background: '#FFCB00', marginRight: 14 },
  h1: { fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 88, lineHeight: 0.95, letterSpacing: '-0.01em', textTransform: 'uppercase', margin: '0 0 20px' },
  sub: { fontFamily: 'Barlow, sans-serif', fontSize: 19, lineHeight: 1.55, color: 'rgba(255,255,255,0.75)', maxWidth: 640, margin: 0 },
  body: { background: '#fff', padding: '96px 40px' },
  inner: { maxWidth: 1100, margin: '0 auto' },
  grid: { display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: 56 },
  left: {},
  block: { padding: '20px 0', borderBottom: '1px solid #E6E6E1' },
  bT: { fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800, fontSize: 13, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#6B6B64', marginBottom: 8 },
  bL: { fontFamily: 'Barlow, sans-serif', fontSize: 19, color: '#0A0A0A', textDecoration: 'none', borderBottom: '2px solid #FFCB00', paddingBottom: 2 },
  bV: { fontFamily: 'Barlow, sans-serif', fontSize: 15, color: '#2E2E2A', lineHeight: 1.6 },
  bNote: { fontFamily: 'Barlow, sans-serif', fontSize: 12, color: '#9B9B94', marginTop: 4 },
  right: {},
  form: { background: '#FAFAF8', border: '1px solid #E6E6E1', borderRadius: 6, padding: '32px 32px 28px', display: 'flex', flexDirection: 'column', gap: 14 },
  fTitle: { fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 28, textTransform: 'uppercase', color: '#0A0A0A', margin: '0 0 6px' },
  lbl: { fontFamily: 'Barlow, sans-serif', fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#4A4A44' },
  input: { fontFamily: 'Barlow, sans-serif', fontSize: 15, padding: '11px 13px', border: '1px solid #CFCFC8', borderRadius: 4, outline: 'none', background: '#fff', color: '#0A0A0A', width: '100%', boxSizing: 'border-box' },
  submit: { background: '#FFCB00', color: '#0A0A0A', border: 0, padding: '14px 24px', borderRadius: 4, cursor: 'pointer', fontFamily: 'Barlow, sans-serif', fontWeight: 700, fontSize: 13, letterSpacing: '0.1em', textTransform: 'uppercase', alignSelf: 'flex-start', marginTop: 6 },
  check: { width: 64, height: 64, borderRadius: '50%', background: '#FFCB00', color: '#0A0A0A', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, fontWeight: 800, margin: '0 auto 10px' },
};
Object.assign(window, { ContactPage });
