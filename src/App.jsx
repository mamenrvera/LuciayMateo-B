import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown, ArrowDownRight, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, CalendarDays,
  Check, ChevronDown, ChevronLeft, ChevronRight, Clock3, Copy, ExternalLink,
  Heart, LockKeyhole, Mail, MapPin, Menu, Music2, Navigation, Pause, Play,
  Send, Sparkles, Upload, Volume2, X
} from 'lucide-react';
import { supabase } from './lib/supabase';
import { wedding as defaultWedding } from './wedding';
import './admin.css';

const blankRsvp = { guest_name: '', attending: 'yes', companions_count: 0, companion_names: '', allergies: false, allergy_details: '', dietary_preference: 'Ninguna', dietary_other: '', dietary_needs: '', transport: false, message: '' };

function useReveal() {
  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal:not(.is-visible)');
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
    }), { threshold: 0.1, rootMargin: '0px 0px -35px 0px' });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  });
}

function Botanical({ className = '' }) {
  return <svg className={`botanical ${className}`} viewBox="0 0 170 260" fill="none" aria-hidden="true">
    <path d="M20 250C45 201 78 151 146 16M45 207C12 201 8 179 11 163c25 4 41 16 34 44Zm28-48c-1-32 19-46 39-48 2 24-9 42-39 48Zm18-39C62 111 60 91 70 72c21 10 31 27 21 48Zm19-36c0-26 16-39 34-42 3 21-7 36-34 42Zm-44 97c29-6 44 8 49 26-21 7-39 1-49-26Z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M20 250c28-54 57-100 91-152" stroke="currentColor" strokeWidth=".7" opacity=".55"/>
  </svg>;
}

function Divider({ label = 'con cariño' }) {
  return <div className="divider" aria-hidden="true"><span/><Heart size={13} strokeWidth={1}/><small>{label}</small><Heart size={13} strokeWidth={1}/><span/></div>;
}

function Header({ names }) {
  const [open, setOpen] = useState(false);
  const links = [['Nuestra historia', '#historia'], ['El gran día', '#dia'], ['Ubicaciones', '#lugar'], ['RSVP', '#rsvp']];
  return <header className="site-header">
    <a className="brand" href="#inicio" aria-label="Volver al inicio">{names.split(' & ').map((part) => part.trim().charAt(0)).join('')}<span>✳</span></a>
    <nav className={open ? 'main-nav nav-open' : 'main-nav'} aria-label="Navegación principal">
      {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      <a href="#rsvp" className="nav-cta" onClick={() => setOpen(false)}>Confirma tu asistencia <ArrowUpRight size={14}/></a>
    </nav>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Cerrar menú' : 'Abrir menú'}>{open ? <X/> : <Menu/>}</button>
  </header>;
}

function Countdown({ date }) {
  const [remaining, setRemaining] = useState(() => getRemaining(date));
  useEffect(() => { const timer = setInterval(() => setRemaining(getRemaining(date)), 1000); return () => clearInterval(timer); }, [date]);
  if (remaining.done) return <div className="countdown-done"><Sparkles size={18}/> ¡Hoy empieza nuestro siempre! <Sparkles size={18}/></div>;
  return <div className="countdown-grid" aria-label="Cuenta atrás">
    {[['days', 'días'], ['hours', 'horas'], ['minutes', 'minutos'], ['seconds', 'segundos']].map(([key, label]) => <div className="count-unit" key={key}><strong>{String(remaining[key]).padStart(2, '0')}</strong><span>{label}</span></div>)}
  </div>;
}
function getRemaining(date) {
  const delta = new Date(date).getTime() - Date.now();
  if (delta <= 0) return { done: true };
  return { done: false, days: Math.floor(delta / 86400000), hours: Math.floor(delta / 3600000) % 24, minutes: Math.floor(delta / 60000) % 60, seconds: Math.floor(delta / 1000) % 60 };
}

function Hero({ data, onDiscover }) {
  return <section className="hero" id="inicio" style={{ '--hero-image': `url("${data.heroImage}")` }}>
    <div className="hero-image" role="img" aria-label={data.heroImageAlt}/><div className="hero-scrim"/>
    <div className="hero-frame"/>
    <div className="hero-content">
      <p className="eyebrow hero-eyebrow"><span/> UNA CELEBRACIÓN DEL AMOR <span/></p>
      <p className="hero-intro">Con inmensa alegría os invitamos a celebrar</p>
      <h1>{data.names}</h1>
      <p className="hero-marry">¡Nos casamos!</p>
      <div className="hero-date"><span/>{data.dateLabel}<span/></div>
      <p className="hero-quote">“{data.openingQuote}”</p>
      <button className="hero-button" onClick={onDiscover}>Descubrir nuestra boda <ArrowDown size={15}/></button>
    </div>
    <span className="hero-side-note">MADRID · ESPAÑA</span>
    <span className="hero-index">01 — 06</span>
    <div className="hero-bottom-mark"><span/>GUARDA LA FECHA<span/></div>
  </section>;
}

function EnvelopeIntro({ data }) {
  const [visible, setVisible] = useState(Boolean(data.envelopeEnabled));
  const [opening, setOpening] = useState(false);
  useEffect(() => { setVisible(Boolean(data.envelopeEnabled)); }, [data.envelopeEnabled]);
  useEffect(() => {
    if (!visible) return undefined;
    document.body.classList.add('modal-open');
    return () => document.body.classList.remove('modal-open');
  }, [visible]);
  if (!visible) return null;
  function openEnvelope() { setOpening(true); window.setTimeout(() => setVisible(false), 1050); }
  return <div className={`envelope-screen ${opening ? 'envelope-opening' : ''}`} role="dialog" aria-modal="true" aria-label="Invitación de boda">
    <p className="eyebrow">UNA INVITACIÓN PARA TI</p>
    <div className="envelope-scene"><div className="letter-card"><span>CON MUCHO CARIÑO</span><strong>{data.names}</strong><small>{data.dateLabel}</small></div><div className="envelope-back"/><div className="envelope-flap"/><div className="envelope-front"/><button className="wax-seal" onClick={openEnvelope} aria-label="Abrir la invitación"><span>{data.shortNames}</span><i>✳</i></button></div>
    <button className="envelope-open-link" onClick={openEnvelope}>Abrir invitación <ArrowDown size={14}/></button>
    <button className="envelope-skip" onClick={() => setVisible(false)}>Ver invitación directamente</button>
  </div>;
}

function Intro({ data }) {
  return <section className="intro-section section-pad" id="bienvenida">
    <Botanical className="intro-leaf"/><div className="intro-label eyebrow">UNA NOTICIA BONITA</div>
    <h2 className="display-title">El amor se celebra<br/><em>mejor juntos.</em></h2>
    <Divider label="18 · 09 · 27"/>
    <p className="intro-copy">{data.intro}</p>
    <p className="signature">Os esperamos,<br/><span>{data.names}</span></p>
  </section>;
}

function Story({ data }) {
  return <section className="story-section section-pad" id="historia">
    <div className="section-heading reveal"><p className="eyebrow">NUESTRO PEQUEÑO UNIVERSO</p><h2 className="display-title">Una historia <em>de dos.</em></h2><p className="section-lede">{data.storyIntro}</p></div>
    <div className="story-timeline">
      {data.story.map((item, index) => <article className={`story-item reveal ${index % 2 ? 'story-reverse' : ''}`} key={item.title}>
        <div className="story-image-wrap"><img src={item.image} alt={item.title} loading="lazy"/><span className="image-caption">{String(index + 1).padStart(2, '0')} / NUESTROS RECUERDOS</span></div>
        <div className="story-marker"><span>{String(index + 1).padStart(2, '0')}</span></div>
        <div className="story-copy"><p className="eyebrow">{item.date}</p><h3>{item.title}</h3><p>{item.text}</p></div>
      </article>)}
    </div>
    <div className="story-end reveal"><span/><Heart size={17}/><span/></div>
  </section>;
}

const timelineIcons = { sun: Sparkles, rings: Heart, glass: Sparkles, plate: Heart, sparkle: Sparkles, music: Music2, star: Sparkles };
function WeddingDay({ data }) {
  const calendarUrl = makeCalendarUrl(data);
  return <section className="day-section section-pad" id="dia">
    <div className="day-top reveal"><div><p className="eyebrow">EL DÍA QUE TANTO ESPERAMOS</p><h2 className="display-title">Un día para<br/><em>recordar.</em></h2></div><div className="day-date-stamp"><span>RESERVA</span><strong>18</strong><small>SEP · 2027</small></div></div>
    <div className="countdown-shell reveal"><p className="eyebrow">FALTAN</p><Countdown date={data.date}/></div>
    <div className="timeline-heading reveal"><p className="eyebrow">SÁBADO · {data.dateLabel}</p><h3>Así será <em>nuestro día</em></h3></div>
    <div className="day-timeline">
      {data.timeline.map((item, index) => { const Icon = timelineIcons[item.icon] || Sparkles; return <article className="day-event reveal" key={`${item.time}-${item.title}`}>
        <div className="event-time">{item.time}</div><div className="event-line"><span className="event-dot"><Icon size={16} strokeWidth={1.2}/></span></div><div className="event-description"><h4>{item.title}</h4><p>{item.description}</p></div>
      </article>; })}
    </div>
    <a className="text-link calendar-link" href={calendarUrl} download="Lucia-y-Mateo.ics"><CalendarDays size={16}/> Añadir a mi calendario <ArrowUpRight size={14}/></a>
  </section>;
}

function Location({ data }) {
  const directions = data.map.replace('maps.google.com/?q=', 'www.google.com/maps/dir/?api=1&destination=');
  return <section className="location-section section-pad" id="lugar">
    <div className="location-intro reveal"><p className="eyebrow">UN LUGAR MUY ESPECIAL</p><h2 className="display-title">Nos vemos <em>en el jardín.</em></h2><p>{data.description}</p></div>
    <div className="location-layout reveal">
      <div className="location-photo"><img src={data.image} alt={`${data.name}, lugar de celebración`} loading="lazy"/><span className="photo-tag">CEREMONIA · CELEBRACIÓN · FIESTA</span></div>
      <div className="location-details"><span className="location-number">01 / EL LUGAR</span><MapPin size={20} strokeWidth={1.2}/><h3>{data.name}</h3><p>{data.address}</p><div className="location-time"><Clock3 size={15}/><span>Os esperamos a las <strong>{data.time}</strong></span></div>
        <div className="location-actions"><a className="button-outline" href={data.map} target="_blank" rel="noreferrer">Ver en Google Maps <ExternalLink size={14}/></a><a className="text-link" href={directions} target="_blank" rel="noreferrer"><Navigation size={14}/> Cómo llegar</a></div>
        <div className="mini-map"><iframe title={`Mapa de ${data.name}`} src={`https://maps.google.com/maps?q=${encodeURIComponent(data.address)}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade"/></div>
      </div>
    </div>
    <p className="location-footnote"><span>✳</span> Todo sucede en el mismo lugar: ceremonia, cóctel, banquete y baile. <span>✳</span></p>
  </section>;
}

function DressCode({ data }) {
  return <section className="dress-section section-pad" id="vestimenta"><div className="dress-copy reveal"><p className="eyebrow">UNA NOTA SOBRE QUÉ PONERSE</p><h2 className="display-title">Con vuestro<br/><em>estilo propio.</em></h2><h3>{data.dressCode}</h3><p>{data.dressDescription}</p><p className="avoid-note">{data.avoidColors}</p></div>
    <div className="dress-art reveal"><div className="dress-photo"><img src="https://images.unsplash.com/photo-1494955870715-979ca4f13bf0?auto=format&fit=crop&w=1100&q=85" alt="Inspiración para una boda de jardín" loading="lazy"/></div><div className="palette-card"><span className="eyebrow">PALETA DE INSPIRACIÓN</span><div className="swatches">{data.colors.map((color) => <i key={color} style={{ backgroundColor: color }} title={color}/>)}</div><small>TONOS TIERRA · VERDES · FLORES</small></div><span className="dress-stamp">GARDEN<br/>PARTY</span></div>
  </section>;
}

function Gifts({ data }) {
  const [copied, setCopied] = useState(false);
  async function copyIban() { try { await navigator.clipboard.writeText(data.iban); setCopied(true); setTimeout(() => setCopied(false), 2200); } catch { setCopied(false); } }
  return <section className="gift-section section-pad" id="regalos"><div className="gift-inner reveal"><div className="gift-icon"><Heart size={21} strokeWidth={1.1}/></div><p className="eyebrow">VUESTRO CARIÑO ES SUFICIENTE</p><h2 className="display-title">Un detalle <em>de corazón.</em></h2><p>{data.giftMessage}</p>
    {data.giftLink && <a className="button-outline" href={data.giftLink} target="_blank" rel="noreferrer">Ver lista de regalos <ArrowUpRight size={15}/></a>}
    {data.iban && <button className="button-outline" onClick={copyIban}>{copied ? <Check size={15}/> : <Copy size={15}/>} {copied ? 'IBAN copiado' : `Copiar IBAN · ${data.iban}`}</button>}
    {!data.giftLink && !data.iban && <span className="gift-placeholder">Con todo nuestro cariño, gracias por estar.</span>}
  </div></section>;
}

function Gallery({ images }) {
  const [active, setActive] = useState(null);
  useEffect(() => { if (active === null) return; function key(e) { if (e.key === 'Escape') setActive(null); if (e.key === 'ArrowRight') setActive((active + 1) % images.length); if (e.key === 'ArrowLeft') setActive((active - 1 + images.length) % images.length); } window.addEventListener('keydown', key); document.body.classList.add('modal-open'); return () => { window.removeEventListener('keydown', key); document.body.classList.remove('modal-open'); }; }, [active, images.length]);
  return <section className="gallery-section section-pad" id="galeria"><div className="gallery-heading reveal"><p className="eyebrow">PEQUEÑOS INSTANTES, GRANDES RECUERDOS</p><h2 className="display-title">Un poquito <em>de nosotros.</em></h2><p>Algunos capítulos de esta historia que ahora queremos compartir contigo.</p></div>
    <div className="gallery-grid">{images.map((image, index) => <button className={`gallery-image gallery-image-${index + 1} reveal`} key={image} onClick={() => setActive(index)} aria-label={`Ampliar fotografía ${index + 1}`}><img src={image} alt={`Recuerdo de Lucía y Mateo ${index + 1}`} loading="lazy"/><span>0{index + 1} <ArrowUpRight size={14}/></span></button>)}</div>
    {active !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Galería de fotografías" onClick={() => setActive(null)}><button className="lightbox-close" aria-label="Cerrar"><X/></button><button className="lightbox-arrow prev" aria-label="Foto anterior" onClick={(e) => { e.stopPropagation(); setActive((active - 1 + images.length) % images.length); }}><ChevronLeft/></button><img src={images[active]} alt={`Fotografía ampliada ${active + 1}`} onClick={(e) => e.stopPropagation()}/><button className="lightbox-arrow next" aria-label="Foto siguiente" onClick={(e) => { e.stopPropagation(); setActive((active + 1) % images.length); }}><ChevronRight/></button><span className="lightbox-count">{String(active + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}</span></div>}
  </section>;
}

function RSVP({ data }) {
  const [form, setForm] = useState(blankRsvp);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  function update(event) { const { name, value, type, checked } = event.target; setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value })); }
  async function submit(event) {
    event.preventDefault(); setError('');
    if (!supabase) { setError('La confirmación online aún no está activada. Contactad con los novios para confirmar vuestra asistencia.'); return; }
    if (form.attending === 'yes' && Number(form.companions_count) > 0 && !form.companion_names.trim()) { setError('Por favor, dinos el nombre de tus acompañantes.'); return; }
    setStatus('sending');
    const payload = { ...form, companions_count: form.attending === 'yes' ? Number(form.companions_count) : 0, companion_names: form.attending === 'yes' ? form.companion_names.trim() : '', allergy_details: form.allergies ? form.allergy_details.trim() : '', dietary_other: form.dietary_preference === 'Otra' ? form.dietary_other.trim() : '' };
    const { error: submitError } = await supabase.from('rsvps').insert(payload);
    if (submitError) { setError('No hemos podido guardar tu respuesta. Inténtalo de nuevo o contacta con los novios.'); setStatus('idle'); return; }
    setStatus('success');
  }
  if (status === 'success') return <section className="rsvp-section section-pad" id="rsvp"><div className="rsvp-success"><span className="success-seal"><Check size={26}/></span><p className="eyebrow">RESPUESTA RECIBIDA</p><h2 className="display-title">Gracias por<br/><em>acompañarnos.</em></h2><p>Tu respuesta ya está con nosotros. Nos hace muchísima ilusión compartir este día contigo.</p><span className="signature">Con cariño, {data.names}</span></div></section>;
  return <section className="rsvp-section section-pad" id="rsvp"><div className="rsvp-layout"><div className="rsvp-aside reveal"><p className="eyebrow">NO TE QUEDES SIN DECIRNOS</p><h2 className="display-title">¿Vienes a<br/><em>celebrarlo?</em></h2><p>Nos encantará saber si puedes acompañarnos. Confírmanos antes del <strong>15 de agosto</strong>, por favor.</p><Divider label="nos vemos pronto"/><p className="rsvp-aside-note">Rellena el formulario por cada invitación familiar. Toda la información sobre alergias y necesidades alimentarias se tratará de forma privada.</p><span className="rsvp-big-date">18<span>·</span>09<span>·</span>27</span><Botanical className="rsvp-leaf"/></div>
    <form className="rsvp-form reveal" onSubmit={submit}>
      <div className="form-heading"><span>01</span><div><h3>Confirma tu asistencia</h3><p>Los campos marcados con * son obligatorios.</p></div></div>
      <label className="field-label">Nombre y apellidos *<input name="guest_name" value={form.guest_name} onChange={update} placeholder="Tu nombre completo" autoComplete="name" required maxLength={120}/></label>
      <fieldset className="attendance-field"><legend>¿Podrás acompañarnos? *</legend><div className="radio-options"><label className={form.attending === 'yes' ? 'radio-card selected' : 'radio-card'}><input type="radio" name="attending" value="yes" checked={form.attending === 'yes'} onChange={update}/><span className="radio-dot"/>¡Sí, allí estaré!</label><label className={form.attending === 'no' ? 'radio-card selected' : 'radio-card'}><input type="radio" name="attending" value="no" checked={form.attending === 'no'} onChange={update}/><span className="radio-dot"/>No podré asistir</label></div></fieldset>
      {form.attending === 'yes' && <>
        <label className="field-label">¿Cuántas personas vienen contigo?<select name="companions_count" value={form.companions_count} onChange={update}><option value="0">Solo yo</option>{[1,2,3,4,5].map((n) => <option value={n} key={n}>{n} {n === 1 ? 'acompañante' : 'acompañantes'}</option>)}</select></label>
        {Number(form.companions_count) > 0 && <label className="field-label conditional-field">Nombre de tus acompañantes *<input name="companion_names" value={form.companion_names} onChange={update} placeholder="Nombre y apellidos" required maxLength={300}/></label>}
        <fieldset className="check-field"><legend>¿Tienes alguna alergia o intolerancia?</legend><label className="check-row"><input type="checkbox" name="allergies" checked={form.allergies} onChange={update}/><span className="custom-check"><Check size={13}/></span>Sí, cuéntanos cuál</label>{form.allergies && <textarea className="conditional-field" name="allergy_details" value={form.allergy_details} onChange={update} placeholder="Alergias o intolerancias" required maxLength={500}/>}</fieldset>
        <label className="field-label">¿Sigues alguna dieta especial?<select name="dietary_preference" value={form.dietary_preference} onChange={update}><option>Ninguna</option><option>Vegetariana</option><option>Vegana</option><option>Sin gluten</option><option>Otra</option></select></label>
        {form.dietary_preference === 'Otra' && <label className="field-label conditional-field">¿Cuál?<input name="dietary_other" value={form.dietary_other} onChange={update} placeholder="Indica tu dieta" required maxLength={150}/></label>}
        <label className="field-label">¿Alguna otra necesidad alimentaria?<textarea name="dietary_needs" value={form.dietary_needs} onChange={update} placeholder="Cuéntanos cualquier detalle que debamos saber" maxLength={500}/></label>
        <label className="check-row transport-row"><input type="checkbox" name="transport" checked={form.transport} onChange={update}/><span className="custom-check"><Check size={13}/></span>Necesito transporte para llegar a la boda</label>
      </>}
      <label className="field-label">¿Quieres dejarnos un mensaje? <textarea name="message" value={form.message} onChange={update} placeholder="Nos encantará leerte…" maxLength={1000}/></label>
      {error && <p className="form-error" role="alert">{error}</p>}
      {!supabase && <p className="form-warning">La recepción online está pendiente de configuración. No se guardará ninguna respuesta hasta conectar Supabase.</p>}
      <button className="button-dark submit-button" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Enviando…' : 'Enviar confirmación'} <Send size={15}/></button>
      <p className="privacy-note"><LockKeyhole size={12}/> Tus datos se utilizarán únicamente para organizar la boda.</p>
    </form></div></section>;
}

function Songs() {
  const [sent, setSent] = useState(false); const [error, setError] = useState(''); const [sending, setSending] = useState(false);
  async function submit(e) { e.preventDefault(); setError(''); if (!supabase) { setError('Las peticiones musicales aún no están activadas.'); return; } setSending(true); const fd = new FormData(e.currentTarget); const { error: err } = await supabase.from('song_requests').insert({ guest_name: fd.get('guest_name'), song_title: fd.get('song_title'), artist: fd.get('artist'), comment: fd.get('comment') || '' }); setSending(false); if (err) setError('No se pudo guardar tu sugerencia. Inténtalo otra vez.'); else setSent(true); }
  return <section className="music-section section-pad" id="musica"><div className="music-disc reveal"><div className="disc-center"><Music2 size={26} strokeWidth={1}/><span>PLAY<br/>LOVE</span></div></div><div className="music-copy reveal"><p className="eyebrow">LA PISTA TAMBIÉN ES VUESTRA</p><h2 className="display-title">Una canción<br/><em>para bailar.</em></h2><p>¿Cuál es esa canción que no puede faltar en una fiesta? Déjanosla y la sumamos a la lista.</p>
    {sent ? <div className="song-thanks"><Check size={17}/> ¡Anotada! Gracias por ponerle banda sonora a nuestro día.</div> : <form className="song-form" onSubmit={submit}><input name="guest_name" placeholder="Tu nombre" aria-label="Tu nombre" required maxLength={120}/><div className="song-inputs"><input name="song_title" placeholder="Nombre de la canción" aria-label="Nombre de la canción" required maxLength={180}/><input name="artist" placeholder="Artista" aria-label="Artista" required maxLength={180}/></div><input name="comment" placeholder="Un mensaje (opcional)" aria-label="Comentario opcional" maxLength={300}/>{error && <p className="form-error">{error}</p>}<button className="text-link" disabled={sending}>{sending ? 'Enviando…' : 'Enviar mi canción'} <ArrowRight size={15}/></button></form>}
  </div></section>;
}

function FAQ({ data }) {
  const [open, setOpen] = useState(0);
  return <section className="faq-section section-pad" id="faq"><div className="faq-heading reveal"><p className="eyebrow">ANTES DEL GRAN DÍA</p><h2 className="display-title">Por si acaso,<br/><em>os contamos.</em></h2><p>Resolvemos algunas dudas para que solo tengáis que preocuparos de disfrutar.</p></div><div className="faq-list reveal">{data.map((item, index) => <div className={`faq-item ${open === index ? 'faq-open' : ''}`} key={item.question}><button aria-expanded={open === index} onClick={() => setOpen(open === index ? -1 : index)}><span className="faq-number">0{index + 1}</span><strong>{item.question}</strong><ChevronDown size={17}/></button>{open === index && <p>{item.answer}</p>}</div>)}</div></section>;
}

function Contact({ data }) {
  return <section className="contact-section section-pad" id="contacto"><div className="contact-inner reveal"><p className="eyebrow">SIEMPRE CERCA</p><h2 className="display-title">¿Una duda?<br/><em>Estamos aquí.</em></h2><p>Para cualquier pregunta o detalle de última hora, puedes contactar con:</p><span className="contact-name">{data.contactName}</span><div className="contact-actions">{data.contactPhone && <><a href={`tel:${data.contactPhone}`}><Navigation size={15}/> Llamar</a><a href={`https://wa.me/${data.contactPhone.replace(/\D/g, '')}`} target="_blank" rel="noreferrer"><MessageIcon/> WhatsApp</a></>}{data.contactEmail && <a href={`mailto:${data.contactEmail}`}><Mail size={15}/> Escribir un email</a>}</div></div></section>;
}
function MessageIcon() { return <Send size={14}/>; }

function Footer({ data }) {
  const [musicOn, setMusicOn] = useState(false);
  return <footer className="site-footer"><div className="footer-top"><a className="footer-monogram" href="#inicio">{data.shortNames}<span>✳</span></a><div className="footer-names">{data.names}<small>{data.dateLabel}</small></div><a className="back-top" href="#inicio">Volver arriba <ArrowUp size={14}/></a></div><div className="footer-bottom"><span>HECHO CON AMOR · {new Date().getFullYear()}</span><div className="footer-controls">{data.musicUrl && <button onClick={() => { const audio = document.getElementById('ambient-audio'); if (musicOn) audio.pause(); else audio.play(); setMusicOn(!musicOn); }} aria-label={musicOn ? 'Desactivar música' : 'Activar música'}>{musicOn ? <Pause size={13}/> : <Volume2 size={14}/>} Música {musicOn ? 'activada' : 'opcional'}</button>}<a href="/admin" className="admin-link">Acceso privado</a></div><span>CON TODO NUESTRO CARIÑO</span></div>{data.musicUrl && <audio id="ambient-audio" src={data.musicUrl} loop/>}</footer>;
}

function MainSite({ data }) {
  useReveal();
  return <><EnvelopeIntro data={data}/><Header names={data.names}/><main><Hero data={data} onDiscover={() => document.getElementById('bienvenida')?.scrollIntoView({ behavior: 'smooth' })}/><Intro data={data}/><Story data={data}/><WeddingDay data={data}/><Location data={data.ceremony}/><DressCode data={data}/><Gifts data={data}/><Gallery images={data.gallery}/><RSVP data={data}/><Songs/><FAQ data={data.faq}/><Contact data={data}/></main><Footer data={data}/></>;
}

function Admin({ data, onUpdate }) {
  const [session, setSession] = useState(null); const [email, setEmail] = useState(''); const [password, setPassword] = useState(''); const [error, setError] = useState(''); const [configText, setConfigText] = useState(JSON.stringify(data, null, 2)); const [rsvps, setRsvps] = useState([]); const [songs, setSongs] = useState([]); const [notice, setNotice] = useState(''); const [busy, setBusy] = useState(false); const [uploadUrl, setUploadUrl] = useState('');
  useEffect(() => { if (!supabase) return; supabase.auth.getSession().then(({ data: result }) => setSession(result.session)); const { data: listener } = supabase.auth.onAuthStateChange((_event, current) => setSession(current)); return () => listener.subscription.unsubscribe(); }, []);
  useEffect(() => { setConfigText(JSON.stringify(data, null, 2)); }, [data]);
  useEffect(() => { if (session) loadAdminData(); }, [session]);
  async function loadAdminData() {
    setBusy(true); setError('');
    const [r, s] = await Promise.all([supabase.from('rsvps').select('*').order('created_at', { ascending: false }), supabase.from('song_requests').select('*').order('created_at', { ascending: false })]);
    if (r.error || s.error) setError('No tienes permisos de administración. Asigna el rol admin a este usuario siguiendo supabase/schema.sql.');
    else { setRsvps(r.data || []); setSongs(s.data || []); }
    const { data: stored } = await supabase.from('wedding_content').select('content').eq('id', 1).maybeSingle();
    if (stored?.content) { onUpdate(stored.content); setConfigText(JSON.stringify(stored.content, null, 2)); }
    setBusy(false);
  }
  async function login(e) { e.preventDefault(); setError(''); const { data: result, error: loginError } = await supabase.auth.signInWithPassword({ email, password }); if (loginError) setError('No se pudo iniciar sesión. Revisa el correo y la contraseña.'); else setSession(result.session); }
  async function saveContent(e) {
    e.preventDefault(); setError(''); setNotice(''); let parsed;
    try { parsed = JSON.parse(configText); } catch { setError('El JSON no es válido. Revisa comas y comillas.'); return; }
    setBusy(true); const { error: saveError } = await supabase.from('wedding_content').upsert({ id: 1, content: parsed, updated_at: new Date().toISOString() }); setBusy(false);
    if (saveError) setError('No se pudo guardar. Comprueba los permisos del administrador.'); else { onUpdate(parsed); setNotice('Cambios guardados. La invitación ya está actualizada.'); }
  }
  async function uploadFile(e) {
    const file = e.target.files?.[0]; if (!file) return; setBusy(true); setError('');
    const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, '-')}`;
    const { error: uploadError } = await supabase.storage.from('wedding-media').upload(safeName, file, { upsert: false, cacheControl: '3600' });
    if (uploadError) setError('No se pudo subir la imagen. Revisa el bucket wedding-media y sus permisos.'); else { const { data: publicUrl } = supabase.storage.from('wedding-media').getPublicUrl(safeName); setUploadUrl(publicUrl.publicUrl); setNotice('Imagen subida. Copia la URL y úsala en heroImage, ceremony.image, story o gallery.'); }
    setBusy(false); e.target.value = '';
  }
  function exportCsv(kind) {
    const rows = kind === 'rsvp' ? rsvps : songs; if (!rows.length) { setError('No hay respuestas para exportar todavía.'); return; }
    const columns = Object.keys(rows[0]); const csv = [columns.join(','), ...rows.map((row) => columns.map((col) => `"${String(row[col] ?? '').replaceAll('"', '""')}"`).join(','))].join('\r\n');
    const url = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' })); const a = document.createElement('a'); a.href = url; a.download = kind === 'rsvp' ? 'confirmaciones-boda.csv' : 'canciones-boda.csv'; a.click(); URL.revokeObjectURL(url);
  }
  async function signOut() { await supabase.auth.signOut(); setSession(null); }
  if (!supabase) return <AdminShell><div className="admin-card"><LockKeyhole/><h1>Configura tu espacio privado</h1><p>Añade las claves de Supabase a <code>.env</code> y ejecuta el esquema de <code>supabase/schema.sql</code>.</p><a className="text-link" href="/">Volver a la invitación <ArrowLeft size={14}/></a></div></AdminShell>;
  if (!session) return <AdminShell><form className="admin-card login-card" onSubmit={login}><a className="text-link" href="/"><ArrowLeft size={14}/> Volver a la invitación</a><p className="eyebrow">ESPACIO PRIVADO</p><h1>Bienvenidos,<br/><em>Lucía & Mateo.</em></h1><p>Inicia sesión para gestionar vuestra invitación.</p><label>Correo electrónico<input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="username"/></label><label>Contraseña<input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password"/></label>{error && <p className="form-error">{error}</p>}<button className="button-dark" type="submit">Entrar <ArrowRight size={15}/></button></form></AdminShell>;
  const attending = rsvps.filter((r) => r.attending === 'yes'); const guestTotal = attending.reduce((sum, r) => sum + 1 + Number(r.companions_count || 0), 0);
  return <AdminShell><div className="admin-dashboard"><div className="admin-top"><div><a className="text-link" href="/"><ArrowLeft size={14}/> Ver invitación</a><p className="eyebrow">PANEL DE ADMINISTRACIÓN</p><h1>Vuestro <em>día,</em><br/>a vuestra manera.</h1></div><button className="button-outline" onClick={signOut}>Cerrar sesión <ArrowUpRight size={14}/></button></div>
    <div className="admin-stats"><div><strong>{rsvps.length}</strong><span>respuestas recibidas</span></div><div><strong>{guestTotal}</strong><span>asistentes confirmados</span></div><div><strong>{rsvps.filter((r) => r.allergies).length}</strong><span>alergias / intolerancias</span></div><div><strong>{rsvps.filter((r) => r.transport).length}</strong><span>necesitan transporte</span></div></div>
    {error && <p className="form-error admin-notice">{error}</p>}{notice && <p className="admin-success"><Check size={15}/>{notice}</p>}{busy && <p className="admin-loading">Actualizando…</p>}
    <div className="admin-grid"><section className="admin-panel admin-wide"><div className="admin-panel-heading"><div><p className="eyebrow">INVITACIÓN</p><h2>Editar contenido</h2></div><Sparkles size={19}/></div><p className="admin-help">Edita los campos, ubicaciones, cronología y fotografías sin tocar código. Recuerda guardar para publicar los cambios en la invitación.</p><form onSubmit={saveContent}><WeddingEditor value={data} onChange={(updated) => { onUpdate(updated); setConfigText(JSON.stringify(updated, null, 2)); }}/><details className="advanced-editor"><summary>Editor avanzado (JSON)</summary><textarea className="json-editor" value={configText} onChange={(e) => setConfigText(e.target.value)} spellCheck="false" aria-label="Configuración avanzada de la invitación"/></details><button className="button-dark" type="submit">Guardar cambios <Check size={15}/></button></form><div className="upload-box"><label className="upload-button"><Upload size={15}/> Subir fotografía<input type="file" accept="image/*" onChange={uploadFile}/></label><span>JPG, PNG o WebP · recomendamos imágenes optimizadas</span>{uploadUrl && <input className="uploaded-url" value={uploadUrl} readOnly onFocus={(e) => e.target.select()} aria-label="URL de imagen subida"/>}</div></section>
      <section className="admin-panel"><div className="admin-panel-heading"><div><p className="eyebrow">CONFIRMACIONES</p><h2>Lista de invitados <span>({rsvps.length})</span></h2></div><button className="icon-button" onClick={() => exportCsv('rsvp')} aria-label="Exportar confirmaciones CSV"><ArrowDown size={17}/></button></div><button className="export-link" onClick={() => exportCsv('rsvp')}>Exportar CSV <ArrowDownRight size={14}/></button><div className="admin-table-wrap"><table><thead><tr><th>Invitado</th><th>Asistencia</th><th>Acompañantes</th><th>Detalles alimentarios</th><th>Transporte</th></tr></thead><tbody>{rsvps.map((r) => <tr key={r.id}><td>{r.guest_name}<small>{r.message}</small></td><td>{r.attending === 'yes' ? 'Sí' : 'No'}</td><td>{r.companions_count}{r.companion_names && <small>{r.companion_names}</small>}</td><td>{[r.allergy_details, r.dietary_preference !== 'Ninguna' && r.dietary_preference, r.dietary_needs].filter(Boolean).join(' · ') || '—'}</td><td>{r.transport ? 'Sí' : 'No'}</td></tr>)}</tbody></table>{!rsvps.length && <p className="empty-state">Aún no hay confirmaciones.</p>}</div></section>
      <section className="admin-panel"><div className="admin-panel-heading"><div><p className="eyebrow">BANDA SONORA</p><h2>Canciones sugeridas <span>({songs.length})</span></h2></div><Music2 size={18}/></div><button className="export-link" onClick={() => exportCsv('songs')}>Exportar CSV <ArrowDownRight size={14}/></button><div className="song-admin-list">{songs.map((song) => <div key={song.id}><Music2 size={15}/><p><strong>{song.song_title}</strong><span>{song.artist} · {song.guest_name}</span>{song.comment && <small>{song.comment}</small>}</p></div>)}{!songs.length && <p className="empty-state">Aún no hay canciones sugeridas.</p>}</div></section>
    </div><p className="admin-security"><LockKeyhole size={13}/> Datos privados visibles solo para administradores autorizados mediante RLS.</p></div></AdminShell>;
}
function AdminShell({ children }) { return <main className="admin-shell"><div className="admin-flower"><Botanical/></div>{children}</main>; }

function makeCalendarUrl(data) {
  const start = new Date(data.date); const end = new Date(start.getTime() + 8 * 60 * 60 * 1000); const stamp = (d) => d.toISOString().replaceAll('-', '').replaceAll(':', '').replace(/\.\d{3}/, '');
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Invitacion Boda//ES', 'BEGIN:VEVENT', `DTSTART:${stamp(start)}`, `DTEND:${stamp(end)}`, `SUMMARY:${data.names} · ¡Nos casamos!`, `LOCATION:${data.ceremony.name}\\, ${data.ceremony.address}`, `DESCRIPTION:${data.intro}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(ics)}`;
}

const fieldNames = {
  names: 'Nombres de la pareja', shortNames: 'Iniciales', envelopeEnabled: 'Mostrar sobre al entrar', date: 'Fecha y hora', dateLabel: 'Fecha para mostrar',
  heroImage: 'Fotografía de portada (URL)', heroImageAlt: 'Descripción de la fotografía de portada', openingQuote: 'Frase de portada',
  intro: 'Texto de bienvenida', storyIntro: 'Introducción a la historia', ceremony: 'Ceremonia y ubicación', name: 'Nombre', address: 'Dirección',
  time: 'Hora', description: 'Descripción', image: 'Fotografía (URL)', map: 'Enlace a Google Maps', timeline: 'Cronología del día',
  story: 'Nuestra historia', gallery: 'Galería de fotografías (URL)', title: 'Título', text: 'Texto', icon: 'Icono',
  dressCode: 'Código de vestimenta', dressDescription: 'Descripción de vestimenta', colors: 'Colores recomendados (hex)',
  avoidColors: 'Colores a evitar', giftMessage: 'Mensaje de regalos', giftLink: 'Enlace a lista de regalos', iban: 'IBAN (opcional)',
  faq: 'Preguntas frecuentes', question: 'Pregunta', answer: 'Respuesta', contactName: 'Persona de contacto', contactPhone: 'Teléfono / WhatsApp',
  contactEmail: 'Email de contacto', musicUrl: 'Audio ambiental (URL)', imageAlt: 'Texto alternativo'
};
function displayFieldName(key) { return fieldNames[key] || key.replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase()); }
function updateNested(source, path, value) {
  if (!path.length) return value;
  const [head, ...tail] = path;
  const copy = Array.isArray(source) ? [...source] : { ...source };
  copy[head] = updateNested(source[head], tail, value);
  return copy;
}
function localDateTimeValue(value) {
  const date = new Date(value);
  const pad = (part) => String(part).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}
function WeddingEditor({ value, onChange }) {
  function renderNode(node, path = [], key = 'content', depth = 0) {
    const label = displayFieldName(key);
    if (Array.isArray(node)) {
      const objectItems = node.some((item) => item && typeof item === 'object');
      return <details className={`editor-group depth-${Math.min(depth, 3)}`} open={depth < 2} key={path.join('.')}><summary>{label}<span>{node.length} {objectItems ? 'elementos' : 'valores'}</span></summary><div className="editor-group-body">
        {node.map((item, index) => <div className="editor-item" key={`${path.join('.')}-${index}`}>
          {item && typeof item === 'object' ? <div className="editor-item-head"><strong>{item.title || item.question || item.name || item.date || `${label} ${index + 1}`}</strong><button type="button" className="remove-item" onClick={() => onChange(updateNested(value, path, node.filter((_, i) => i !== index)))}>Eliminar</button></div> : null}
          {renderNode(item, [...path, index], String(index + 1), depth + 1)}
          {!objectItems && <button type="button" className="remove-item" onClick={() => onChange(updateNested(value, path, node.filter((_, i) => i !== index)))}>Eliminar</button>}
        </div>)}
        <button type="button" className="add-item" onClick={() => { const sample = node.length ? node[node.length - 1] : key === 'timeline' ? { time: '12:00', title: 'Nuevo momento', description: 'Descripción del momento', icon: 'sparkle' } : key === 'story' ? { date: 'NUEVA FECHA', title: 'Nuevo recuerdo', text: 'Descripción del recuerdo', image: '' } : key === 'faq' ? { question: 'Nueva pregunta', answer: 'Respuesta' } : key === 'colors' || key === 'gallery' ? '' : {}; onChange(updateNested(value, path, [...node, sample && typeof sample === 'object' ? { ...sample } : sample])); }}>+ Añadir {label.toLowerCase()}</button>
      </div></details>;
    }
    if (node && typeof node === 'object') {
      return <details className={`editor-group depth-${Math.min(depth, 3)}`} open={depth < 1} key={path.join('.')}><summary>{label}</summary><div className="editor-group-body">{Object.entries(node).map(([childKey, child]) => renderNode(child, [...path, childKey], childKey, depth + 1))}</div></details>;
    }
    const isLong = typeof node === 'string' && (node.length > 100 || ['description','text','answer','intro','storyIntro','openingQuote','message','avoidColors','giftMessage','dressDescription'].includes(key));
    const isDate = key === 'date' && typeof node === 'string';
    const inputValue = isDate ? localDateTimeValue(node) : node ?? '';
    return <label className="editor-field" key={path.join('.')}><span>{label}</span>{typeof node === 'boolean' ? <input type="checkbox" checked={node} onChange={(e) => onChange(updateNested(value, path, e.target.checked))}/> : isLong ? <textarea value={inputValue} onChange={(e) => onChange(updateNested(value, path, e.target.value))} rows={3}/> : <input type={isDate ? 'datetime-local' : 'text'} value={inputValue} onChange={(e) => onChange(updateNested(value, path, isDate ? new Date(e.target.value).toISOString() : e.target.value))}/>}</label>;
  }
  return <div className="wedding-editor">{Object.entries(value).map(([key, item]) => renderNode(item, [key], key, 0))}</div>;
}

export default function App() {
  const [data, setData] = useState(defaultWedding);
  useEffect(() => { if (!supabase) return; let active = true; supabase.from('wedding_content').select('content').eq('id', 1).maybeSingle().then(({ data: row }) => { if (active && row?.content) setData({ ...defaultWedding, ...row.content }); }); return () => { active = false; }; }, []);
  return window.location.pathname.replace(/\/$/, '') === '/admin' ? <Admin data={data} onUpdate={setData}/> : <MainSite data={data}/>;
}
