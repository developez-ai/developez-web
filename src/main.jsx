import React from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'

const WHATSAPP = import.meta.env.VITE_WHATSAPP || ''
const EMAIL = import.meta.env.VITE_EMAIL || 'developez@hotmail.com'
const waLink = WHATSAPP
  ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hola Antonio, tengo un negocio y quiero información sobre developez. Apúntame a la lista de espera de enero.')}`
  : `mailto:${EMAIL}?subject=${encodeURIComponent('Lista de espera developez — mi negocio')}`

const Logo = () => (
  <svg viewBox="0 0 240 240" className="logo" aria-hidden="true">
    <rect width="240" height="240" rx="52" fill="#101836"/>
    <path d="M82 66 L36 120 L82 174" fill="none" stroke="#22D3EE" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M140 58 L102 182" fill="none" stroke="#FFFFFF" strokeWidth="22" strokeLinecap="round"/>
    <path d="M158 66 L204 120 L158 174" fill="none" stroke="#818CF8" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const servicios = [
  { n:'Web sencilla', p:'149 €', u:'pago único · 3-5 días', d:'Tu negocio en internet: servicios o carta, fotos, horario, ubicación y botones para llamar y escribir por WhatsApp. Pensada para el móvil.', f:['Dominio a tu nombre (~12 €/año)','Mapa y cómo llegar','Una ronda de cambios incluida'] },
  { n:'Pack Presencia Local', p:'249 €', u:'pago único · 1 semana', d:'Web + ficha de Google puesta al día + cartel QR para que tus clientes dejen reseña en 10 segundos.', f:['Todo lo de la web sencilla','Ficha de Google completa','QR de reseñas para el mostrador'], destacado:true },
  { n:'ReservaLocal', p:'199-299 €', u:'+ 29-49 €/mes · sin permanencia', d:'Citas online sin llamadas para peluquerías, clínicas, fisios y talleres. Tus clientes reservan desde el móvil.', f:['Servicios, equipo y horarios','Panel de agenda y bloqueos','Te enseño a usarla'] },
  { n:'Gym Rutinas', p:'299 €', u:'+ 49 €/mes · sin permanencia', d:'App con la marca de tu gimnasio: rutinas, progreso y récords de cada socio, y citas de fisioterapia si la tienes.', f:['Instalable en el móvil','Rutinas y récords','Módulo de fisio opcional'] },
]
const extras = [
  ['WhatsApp Business configurado','79 €'],['Carta o menú con QR actualizable','99 €'],
  ['Arreglo de una web existente','desde 60 €'],['Mantenimiento mensual','15-25 €/mes'],
]
const proyectos = [
  { n:'OpenLocal', d:'Sistema abierto para negocios locales: mini-web, reservas, carta QR, reseñas y clientes en una sola herramienta.', demo:'https://developez-ai.github.io/openlocal/', repo:'https://github.com/developez-ai/openlocal' },
  { n:'ReservaLocal', d:'Reservas y citas online para peluquerías, clínicas, fisios y talleres, con panel para el negocio.', demo:'https://developez-ai.github.io/reservalocal/', repo:'https://github.com/developez-ai/reservalocal' },
  { n:'Portfolio Antonio', d:'Mi portfolio personal: quién soy, qué sé hacer y los proyectos que estoy construyendo.', demo:'https://developez-ai.github.io/portfolio-antonio/', repo:'https://github.com/developez-ai/portfolio-antonio' },
]

function App(){
  return <>
    <header>
      <a className="marca" href="#inicio"><Logo/><span>developez</span></a>
      <nav><a href="#servicios">Servicios</a><a href="#proyectos">Proyectos</a><a href="#sobre">Sobre mí</a></nav>
      <a className="btn btn-mini" href="#lista">Lista de espera</a>
    </header>
    <main id="inicio">
      <section className="hero">
        <p className="kicker">{'</>'} La Carlota · Córdoba · Negocios locales</p>
        <h1>Webs para<br/><span className="grad">negocios locales</span></h1>
        <p className="sub">Soy Antonio López Hidalgo. Hago webs y herramientas sencillas para negocios de La Carlota y Córdoba: ficha de Google, reservas online y carta QR para que te encuentren, te llamen y te reserven desde el móvil. Precios cerrados, sin permanencia y con las cuentas siempre a tu nombre.</p>
        <div className="cta">
          <a className="btn" href="#lista">Apuntarme a la lista de espera</a>
          <a className="btn btn-claro" href="#servicios">Ver servicios y precios</a>
        </div>
        <p className="aviso"><strong>Arranque en enero de 2027.</strong> Ahora estoy preparando todo y abriendo lista de espera sin compromiso: te apunto, te enseño una demo de tu negocio y empezamos en enero. No acepto encargos pagados ni cobro nada antes de darme de alta como autónomo y poder facturar en orden.</p>
      </section>

      <section id="servicios">
        <h2>Servicios y precios de arranque</h2>
        <p className="intro">Precios bajos de lanzamiento para los primeros negocios de la zona. Lo que acordemos por escrito es lo que pagas.</p>
        <div className="grid">
          {servicios.map(s=>(
            <article key={s.n} className={s.destacado?'card destacada':'card'}>
              {s.destacado && <span className="tag">El más completo</span>}
              <h3>{s.n}</h3><p className="precio">{s.p}</p><p className="unidad">{s.u}</p>
              <p>{s.d}</p><ul>{s.f.map(f=><li key={f}>{f}</li>)}</ul>
            </article>))}
        </div>
        <div className="extras">{extras.map(([n,p])=><div key={n}><span>{n}</span><strong>{p}</strong></div>)}</div>
        <p className="nota">Sin promesas de salir primero en Google ni de un número de clientes: garantizo el trabajo descrito, en el plazo acordado. Dominio, ficha de Google y perfiles se crean a nombre de tu negocio.</p>
      </section>

      <section id="proyectos">
        <h2>Herramientas propias, hechas aquí</h2>
        <p className="intro">Demos en vivo y código abierto: puedes probarlas ahora mismo y ver cómo trabajo.</p>
        <div className="grid grid3">
          {proyectos.map(p=>(
            <article key={p.n} className="card">
              <h3>{p.n}</h3><p>{p.d}</p>
              <p className="enlaces">
                <a href={p.demo} target="_blank" rel="noreferrer">Ver demo en vivo →</a>
                <a href={p.repo} target="_blank" rel="noreferrer">Código en GitHub →</a>
              </p>
            </article>))}
        </div>
      </section>

      <section id="sobre" className="sobre">
        <h2>Hola, soy Antonio</h2>
        <p>Soy Antonio López Hidalgo, de La Carlota (Córdoba). Tengo el Grado Medio de Informática con matrícula y estoy cursando el Grado Superior de Desarrollo de Aplicaciones Web en ILERNA. developez nace para hacer bien los primeros trabajos con negocios de la zona y que me recomendéis: trato directo conmigo, sin intermediarios y sin letra pequeña.</p>
      </section>

      <section id="lista" className="lista">
        <h2>Lista de espera de enero</h2>
        <p>Cuéntame qué negocio tienes y qué necesitas. Te apunto sin compromiso, te enseño una demo y en enero empezamos. No cobro nada ni acepto encargos pagados hasta estar dado de alta como autónomo y poder facturar en orden.</p>
        <div className="cta">
          <a className="btn" href={waLink}>{WHATSAPP ? 'Escribir por WhatsApp' : 'Escribir por correo'}</a>
          <a className="btn btn-claro" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
      </section>
    </main>
    <footer>
      <span className="marca"><Logo/><span>developez</span></span>
      <p>Webs para negocios locales · Antonio López Hidalgo · La Carlota (Córdoba) · Arranque enero 2027</p>
    </footer>
    <a className="flotante" href="#lista">Lista de espera</a>
  </>
}
createRoot(document.getElementById('root')).render(<App/>)
