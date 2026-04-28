// Shared header used across all pages
const Header = ({ current, nav, onBook }) => {
  const links = [
    { id: 'home', label: 'Home' },
    { id: 'programs', label: 'Programs' },
    { id: 'approach', label: 'Approach' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ];
  return (
    <header style={hdrStyles.nav}>
      <a href="#" onClick={(e) => { e.preventDefault(); nav('home'); }} style={{ display: 'flex', alignItems: 'center' }}>
        <img src="../assets/logo-transparent.png" alt="SafeK9" style={hdrStyles.logo} />
      </a>
      <nav style={hdrStyles.links}>
        {links.map(l => (
          <a key={l.id} href="#" onClick={(e) => { e.preventDefault(); nav(l.id); }}
             style={{ ...hdrStyles.link, ...(current === l.id ? hdrStyles.on : {}) }}>
            {l.label}
          </a>
        ))}
      </nav>
      <div style={{ flex: 1 }} />
      <button onClick={onBook} style={hdrStyles.cta}>Book consultation</button>
    </header>
  );
};

const hdrStyles = {
  nav: { background: '#0A0A0A', color: '#fff', display: 'flex', alignItems: 'center', padding: '0 40px', height: 76, gap: 40, position: 'sticky', top: 0, zIndex: 50, borderBottom: '1px solid rgba(255,255,255,0.08)' },
  logo: { height: 36, display: 'block' },
  links: { display: 'flex', gap: 30, marginLeft: 20 },
  link: { color: 'rgba(255,255,255,0.72)', textDecoration: 'none', fontFamily: 'Barlow, sans-serif', fontSize: 13, fontWeight: 500, letterSpacing: '0.1em', textTransform: 'uppercase', padding: '8px 0', borderBottom: '2px solid transparent', cursor: 'pointer', transition: 'color 120ms, border-color 120ms' },
  on: { color: '#fff', borderColor: '#FFCB00' },
  cta: { background: '#FFCB00', color: '#0A0A0A', border: 0, padding: '12px 20px', borderRadius: 4, cursor: 'pointer', fontFamily: 'Barlow, sans-serif', fontWeight: 700, fontSize: 13, letterSpacing: '0.1em', textTransform: 'uppercase' },
};

Object.assign(window, { SiteHeader: Header });
