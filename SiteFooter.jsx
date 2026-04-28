// Footer
const SiteFooter = ({ nav }) => (
  <footer style={ftStyles.root}>
    <div style={ftStyles.inner}>
      <div style={ftStyles.top}>
        <div>
          <img src="../assets/logo-transparent.png" alt="SafeK9" style={ftStyles.logo} />
          <div style={ftStyles.tagline}>Teaching People <span style={{color:'#FFCB00',margin:'0 4px'}}>|</span> Training Dogs</div>
          <div style={ftStyles.addr}>Consultations by appointment.<br/>Reply within 24 hours.</div>
        </div>
        <div style={ftStyles.cols}>
          <FCol title="Programs" items={[['Obedience I','programs'],['Off-leash reliability','programs'],['Personal protection','programs'],['Private coaching','programs'],['Board & train','programs']]} nav={nav} />
          <FCol title="Company" items={[['About','about'],['Approach','approach'],['Contact','contact']]} nav={nav} />
          <FCol title="Get in touch" items={[['Email us','contact'],['WhatsApp','contact'],['Book consultation','contact']]} nav={nav} />
        </div>
      </div>
      <div style={ftStyles.bottom}>
        <div style={ftStyles.copy}>© {new Date().getFullYear()} SafeK9. All rights reserved.</div>
        <div style={{ display: 'flex', gap: 20 }}>
          <a style={ftStyles.link}>Privacy</a>
          <a style={ftStyles.link}>Terms</a>
        </div>
      </div>
    </div>
  </footer>
);

const FCol = ({ title, items, nav }) => (
  <div>
    <div style={ftStyles.colTitle}>{title}</div>
    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
      {items.map(([t, to]) => (
        <li key={t} style={{ padding: '5px 0' }}>
          <a style={ftStyles.link} onClick={(e) => { e.preventDefault(); nav(to); }}>{t}</a>
        </li>
      ))}
    </ul>
  </div>
);

const ftStyles = {
  root: { background: '#0A0A0A', color: '#fff', padding: '64px 40px 32px', borderTop: '3px solid #FFCB00' },
  inner: { maxWidth: 1200, margin: '0 auto' },
  top: { display: 'grid', gridTemplateColumns: '1.3fr 2fr', gap: 40, paddingBottom: 40, borderBottom: '1px solid rgba(255,255,255,0.1)' },
  logo: { height: 44, display: 'block', marginBottom: 16 },
  tagline: { fontFamily: 'Barlow, sans-serif', fontSize: 12, fontWeight: 500, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.7)', marginBottom: 18 },
  addr: { fontFamily: 'Barlow, sans-serif', fontSize: 14, color: 'rgba(255,255,255,0.6)', lineHeight: 1.55 },
  cols: { display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28 },
  colTitle: { fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 800, fontSize: 14, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#FFCB00', marginBottom: 14 },
  link: { color: 'rgba(255,255,255,0.7)', textDecoration: 'none', fontFamily: 'Barlow, sans-serif', fontSize: 14, cursor: 'pointer' },
  bottom: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 20 },
  copy: { fontFamily: 'Barlow, sans-serif', fontSize: 12, color: 'rgba(255,255,255,0.5)' },
};

Object.assign(window, { SiteFooter });
