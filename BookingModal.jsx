// Reusable booking modal — same pattern as UI kit, site-wide
const BookingModal = ({ open, onClose }) => {
  const [step, setStep] = React.useState(0);
  const [form, setForm] = React.useState({ name: '', email: '', phone: '', dog: '', breed: 'German Shepherd', age: '', program: 'Obedience I', notes: '' });
  if (!open) return null;
  const upd = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const submit = (e) => { e.preventDefault(); setStep(1); };
  return (
    <div style={bmStyles.overlay} onClick={onClose}>
      <div style={bmStyles.modal} onClick={(e) => e.stopPropagation()}>
        <button style={bmStyles.close} onClick={() => { setStep(0); onClose(); }}>×</button>
        {step === 0 && (
          <>
            <div style={bmStyles.eyebrow}>Book a consultation</div>
            <h2 style={bmStyles.h2}>Tell us about your dog.</h2>
            <p style={bmStyles.intro}>One hour. No sales pitch. We'll come back within 24 hours with a plan.</p>
            <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={bmStyles.row}>
                <BmField label="Your name" value={form.name} onChange={upd('name')} required />
                <BmField label="Phone" value={form.phone} onChange={upd('phone')} />
              </div>
              <BmField label="Email" type="email" value={form.email} onChange={upd('email')} required />
              <div style={bmStyles.row}>
                <BmField label="Dog's name" value={form.dog} onChange={upd('dog')} required />
                <BmField label="Age" value={form.age} onChange={upd('age')} placeholder="e.g. 14 months" />
              </div>
              <div style={bmStyles.row}>
                <BmSelect label="Breed" value={form.breed} onChange={upd('breed')}
                  options={['German Shepherd','Belgian Malinois','Dutch Shepherd','Rottweiler','Doberman','Labrador','Mixed breed','Other']} />
                <BmSelect label="Program interest" value={form.program} onChange={upd('program')}
                  options={['Obedience I','Off-Leash Reliability','Personal Protection','Board & Train','Private Coaching','Not sure yet']} />
              </div>
              <label style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <span style={bmStyles.fieldLbl}>What are you working on?</span>
                <textarea rows="3" value={form.notes} onChange={upd('notes')} style={{...bmStyles.input, resize:'vertical',fontFamily:'Barlow, sans-serif'}} placeholder="Pulling on leash, reactivity, recall, off-leash..."/>
              </label>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 10 }}>
                <button type="button" onClick={onClose} style={bmStyles.ghost}>Cancel</button>
                <button type="submit" style={bmStyles.primary}>Request consultation →</button>
              </div>
            </form>
          </>
        )}
        {step === 1 && (
          <div style={{ textAlign: 'center', padding: '20px 0 10px' }}>
            <div style={bmStyles.check}>✓</div>
            <h2 style={bmStyles.h2}>Request received.</h2>
            <p style={bmStyles.confirm}>We'll reach out within 24 hours.<br/>Check <b>{form.email || 'your email'}</b>.</p>
            <button onClick={() => { setStep(0); onClose(); }} style={bmStyles.primary}>Done</button>
          </div>
        )}
      </div>
    </div>
  );
};
const BmField = ({ label, ...props }) => (
  <label style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
    <span style={bmStyles.fieldLbl}>{label}</span>
    <input style={bmStyles.input} {...props} />
  </label>
);
const BmSelect = ({ label, options, ...props }) => (
  <label style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1 }}>
    <span style={bmStyles.fieldLbl}>{label}</span>
    <select style={bmStyles.input} {...props}>{options.map(o => <option key={o}>{o}</option>)}</select>
  </label>
);
const bmStyles = {
  overlay: { position: 'fixed', inset: 0, background: 'rgba(10,10,10,0.78)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 },
  modal: { background: '#fff', borderRadius: 6, width: 'min(660px, 100%)', padding: '36px 36px 32px', position: 'relative', maxHeight: '92vh', overflow: 'auto' },
  close: { position: 'absolute', top: 14, right: 14, width: 32, height: 32, border: 0, background: 'transparent', fontSize: 28, cursor: 'pointer', color: '#6B6B64', lineHeight: 1 },
  eyebrow: { fontFamily: 'Barlow, sans-serif', fontSize: 12, fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#6B6B64', marginBottom: 8 },
  h2: { fontFamily: 'Barlow Condensed, sans-serif', fontWeight: 900, fontSize: 40, textTransform: 'uppercase', letterSpacing: '-0.005em', margin: '0 0 10px', lineHeight: 1 },
  intro: { fontFamily: 'Barlow, sans-serif', fontSize: 15, color: '#4A4A44', margin: '0 0 20px' },
  row: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 },
  fieldLbl: { fontFamily: 'Barlow, sans-serif', fontSize: 11, fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#4A4A44' },
  input: { fontFamily: 'Barlow, sans-serif', fontSize: 15, padding: '10px 12px', border: '1px solid #CFCFC8', borderRadius: 4, outline: 'none', background: '#fff', color: '#0A0A0A', width: '100%', boxSizing: 'border-box' },
  primary: { background: '#FFCB00', color: '#0A0A0A', border: 0, padding: '13px 24px', borderRadius: 4, cursor: 'pointer', fontFamily: 'Barlow, sans-serif', fontWeight: 700, fontSize: 13, letterSpacing: '0.1em', textTransform: 'uppercase' },
  ghost: { background: 'transparent', color: '#0A0A0A', border: '2px solid #CFCFC8', padding: '11px 20px', borderRadius: 4, cursor: 'pointer', fontFamily: 'Barlow, sans-serif', fontWeight: 600, fontSize: 13, letterSpacing: '0.1em', textTransform: 'uppercase' },
  check: { width: 64, height: 64, borderRadius: '50%', background: '#FFCB00', color: '#0A0A0A', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, fontWeight: 800, margin: '0 auto 18px' },
  confirm: { fontFamily: 'Barlow, sans-serif', fontSize: 16, lineHeight: 1.55, color: '#4A4A44', margin: '0 0 28px' },
};
Object.assign(window, { BookingModal });
