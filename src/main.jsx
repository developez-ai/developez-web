import React from 'react'
import { createRoot } from 'react-dom/client'
import './style.css'
import { openlocal, reservalocal, taberna, gym, developez } from './imagenes.js'

const WHATSAPP = import.meta.env.VITE_WHATSAPP || '34676417979'
const EMAIL = import.meta.env.VITE_EMAIL || 'developez@hotmail.com'
const waLink = WHATSAPP
  ? `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hola Antonio, tengo un negocio y quiero que me apuntes a la lista de enero.')}`
  : `mailto:${EMAIL}?subject=${encodeURIComponent('Apúntame a la lista de enero — mi negocio')}`

const Logo = () => (
  <svg viewBox="0 0 240 240" className="logo" aria-hidden="true">
    <rect width="240" height="240" rx="52" fill="#101836"/>
    <path d="M82 66 L36 120 L82 174" fill="none" stroke="#22D3EE" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M140 58 L102 182" fill="none" stroke="#FFFFFF" strokeWidth="22" strokeLinecap="round"/>
    <path d="M158 66 L204 120 L158 174" fill="none" stroke="#818CF8" strokeWidth="24" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const servicios = [
  { n:'Web sencilla', p:'149 €', u:'pago único · lista en 3-5 días',
    d:'Una página clara con lo que vendes, tus fotos, el horario y botones para llamarte o escribirte por WhatsApp. Sin florituras: que quien te busque en el móvil te encuentre y te llame.',
    f:['El dominio va a tu nombre (unos 12 € al año)','Mapa con el «cómo llegar»','Un repaso de cambios incluido'] },
  { n:'Pack Presencia Local', p:'249 €', u:'pago único · lista en una semana', destacado:true,
    d:'La web, tu ficha de Google puesta al día y un cartel con QR para el mostrador. El cliente lo escanea y te deja la reseña en diez segundos, que es lo que más mira la gente antes de entrar.',
    f:['Todo lo de la web sencilla','Ficha de Google completa, con fotos y horario','Cartel QR de reseñas para imprimir'] },
  { n:'ReservaLocal', p:'199-299 €', u:'+ 29-49 €/mes · sin permanencia',
    d:'Para que tus clientes cojan cita solos, sin llamarte a mitad de un corte o de una sesión. Eligen servicio, día y hora libre, y a ti te llega la agenda ordenada.',
    f:['Servicios, equipo y horarios a tu manera','Agenda del día y bloqueos (vacaciones, festivos)','Te enseño a usarla en persona'] },
  { n:'Gym Rutinas', p:'299 €', u:'+ 49 €/mes · sin permanencia',
    d:'Una app con el nombre y los colores de tu gimnasio. Cada socio ve su rutina, apunta sus marcas y, si tienes fisio en el centro, también puede pedir cita desde ahí.',
    f:['Se instala en el móvil como una app más','Rutinas, progreso y récords de cada socio','Citas de fisioterapia si la necesitas'] },
]
const extras = [
  ['WhatsApp Business bien configurado','79 €'],
  ['Carta con QR que actualizas tú','99 €'],
  ['Arreglar una web que ya tienes','desde 60 €'],
  ['Mantenimiento mes a mes','15-25 €/mes'],
]

const proyectos = [
  { n:'OpenLocal', img:openlocal, alt:'Móvil con el panel de OpenLocal: reservas, carta QR y reseñas',
    d:'Esto lo estoy construyendo yo: en una sola herramienta, la mini-web del negocio, las reservas, la carta con QR, las reseñas y la lista de clientes. Pruébala, que para eso está.',
    demo:'https://developez-ai.github.io/openlocal/', repo:'https://github.com/developez-ai/openlocal', estado:'Demo en vivo' },
  { n:'ReservaLocal', img:reservalocal, alt:'Móvil reservando cita en una peluquería con ReservaLocal',
    d:'La de las citas. Entras, eliges servicio y hora libre, y reservas. Por detrás, el negocio ve su agenda y bloquea los días que cierra. Así de simple tiene que ser.',
    demo:'https://developez-ai.github.io/reservalocal/', repo:'https://github.com/developez-ai/reservalocal', estado:'Demo en vivo' },
  { n:'Web de bar, con su carta', img:taberna, alt:'Móvil sobre la mesa de un bar mostrando su web y su carta',
    d:'Ejemplo de cómo quedaría la web de un bar de aquí: la carta, el menú del día, fotos de verdad y el botón de llamar bien grande. Nada de textos de relleno.',
    demo:null, repo:null, estado:'Ejemplo de diseño' },
  { n:'Mi portfolio', img:developez, alt:'Marca developez sobre fondo oscuro',
    d:'Quién soy, qué sé hacer y en qué estoy trabajando. Si quieres saber con quién vas a tratar antes de llamarme, empieza por ahí.',
    demo:'https://developez-ai.github.io/portfolio-antonio/', repo:'https://github.com/developez-ai/portfolio-antonio', estado:'En vivo' },
]

const futuras = [
  { n:'App de gimnasio con fisio', img:gym, alt:'Móvil en un gimnasio con rutinas y cita de fisioterapia',
    d:'Ya funciona en pruebas: rutinas, marcas de cada socio y citas de fisioterapia en la misma app. La estoy dejando fina para enseñarla en persona a los gimnasios de la zona.' },
  { n:'Recordatorios por WhatsApp', img:reservalocal, alt:'Móvil con una cita reservada',
    d:'Que la cita se recuerde sola el día antes por WhatsApp, para que no te dejen tirado. Es lo siguiente que quiero meter en ReservaLocal.' },
  { n:'Carta QR y reseñas, juntas', img:openlocal, alt:'Panel con carta QR y reseñas de clientes',
    d:'Cambias el menú del día desde el móvil y el QR de la mesa ya muestra el nuevo. Y al pagar, otro QR para la reseña. Sin imprimir cartas cada dos por tres.' },
]

const pasos = [
  ['1', 'Me cuentas tu negocio', 'Por correo o en persona, como prefieras. Qué vendes, qué te falta y qué te gustaría que hiciera la web por ti. Sin compromiso y sin venderte humo.'],
  ['2', 'Te enseño una demo', 'Antes de pagar nada, ves cómo quedaría lo tuyo con tus fotos y tus precios. Si no te convence, ahí se queda la cosa y tan amigos.'],
  ['3', 'Lo dejamos funcionando', 'En enero, cuando arranque, lo montamos en los días acordados y te enseño a tocar lo básico. El dominio y las cuentas quedan a tu nombre, siempre.'],
]

function App(){
  return <>
    <div className="fondo" aria-hidden="true"><span className="orbe orbe-a"/><span className="orbe orbe-b"/><span className="rejilla"/></div>
    <header>
      <a className="marca" href="#inicio"><Logo/><span>developez</span></a>
      <nav>
        <a href="#servicios">Precios</a><a href="#proyectos">Demos</a>
        <a href="#futuras">En camino</a><a href="#sobre">Quién soy</a>
      </nav>
      <a className="btn btn-mini" href="#lista">Lista de enero</a>
    </header>
    <main id="inicio">
      <section className="hero">
        <div className="hero-texto">
          <p className="kicker">{'</>'} Antonio López · La Carlota, Córdoba</p>
          <h1>Tu negocio, en el móvil<br/>de tus <span className="grad">clientes</span></h1>
          <p className="sub">Soy Antonio, de La Carlota. Hago webs y herramientas sencillas para los negocios de aquí y de Córdoba: que te encuentren en Google, te llamen con un toque y te reserven sin tener que llamar. Precio cerrado desde el principio y trato directo conmigo, sin intermediarios.</p>
          <div className="cta">
            <a className="btn" href="#lista">Apúntame a la lista de enero</a>
            <a className="btn btn-claro" href="#proyectos">Ver las demos</a>
          </div>
          <p className="aviso"><strong>Empiezo en enero de 2027.</strong> Ahora estoy preparándolo todo y apuntando negocios en una lista, sin compromiso. No cobro nada ni acepto encargos pagados hasta darme de alta como autónomo y poder facturarte como es debido.</p>
        </div>
        <div className="hero-imagen">
          <img src={openlocal} alt="Móvil con OpenLocal: reservas, carta QR y reseñas de un negocio local"/>
          <div className="hero-tarjeta">
            <strong>Desde 149 €</strong>
            <span>precio cerrado, sin permanencia</span>
          </div>
        </div>
      </section>

      <section className="franja">
        <p>«Es que la gente busca en el móvil, no ve mi horario ni mi teléfono, y se va al de al lado.»</p>
        <p className="franja-nota">Eso es justo lo que arreglo. Ni más, ni menos.</p>
      </section>

      <section id="servicios">
        <p className="kicker">Precios claros</p>
        <h2>Lo que cuesta, sin letra pequeña</h2>
        <p className="intro">Son precios de arranque, pensados para los primeros negocios de la zona. Lo que hablemos y quede por escrito es lo que pagas. Ni un euro más por sorpresa.</p>
        <div className="problema">
          <h3>Dime tu problema, que yo te lo resuelvo con una herramienta web</h3>
          <p>¿Se te pierden citas porque todo va por teléfono y papel? ¿Cambias el menú cada día y la carta impresa siempre va tarde? ¿Tus clientes no te dejan reseñas, o cada socio del gimnasio lleva su rutina en una libreta? Cuéntame qué te quita tiempo y te monto una web o una app sencilla que te haga el trabajo más fácil. Si no se puede, también te lo digo.</p>
        </div>
        <div className="grid">
          {servicios.map(s=>(
            <article key={s.n} className={s.destacado?'card destacada':'card'}>
              {s.destacado && <span className="tag">El que yo cogería</span>}
              <h3>{s.n}</h3><p className="precio">{s.p}</p><p className="unidad">{s.u}</p>
              <p>{s.d}</p><ul>{s.f.map(f=><li key={f}>{f}</li>)}</ul>
            </article>))}
        </div>
        <div className="extras">{extras.map(([n,p])=><div key={n}><span>{n}</span><strong>{p}</strong></div>)}</div>
        <p className="nota">Te lo digo claro: no te prometo salir el primero en Google ni un número de clientes, porque eso no lo puede prometer nadie en serio. Lo que sí te garantizo es el trabajo que acordemos, hecho en el plazo que digamos.</p>
      </section>

      <section id="proyectos">
        <p className="kicker">Pruébalo tú mismo</p>
        <h2>Demos que puedes tocar ahora</h2>
        <p className="intro">No me creas a mí: entra y trastea. Son datos de ejemplo, así que puedes reservar, cancelar y tocar todo sin miedo a romper nada.</p>
        <div className="grid grid2">
          {proyectos.map(p=>(
            <article key={p.n} className="card proyecto">
              <div className="proyecto-img"><img src={p.img} alt={p.alt} loading="lazy"/><span className="estado">{p.estado}</span></div>
              <div className="proyecto-cuerpo">
                <h3>{p.n}</h3><p>{p.d}</p>
                {p.demo && <p className="enlaces">
                  <a href={p.demo} target="_blank" rel="noreferrer">Probar la demo →</a>
                  <a href={p.repo} target="_blank" rel="noreferrer">Ver el código →</a>
                </p>}
              </div>
            </article>))}
        </div>
      </section>

      <section id="futuras">
        <p className="kicker">En el taller</p>
        <h2>Lo que estoy preparando</h2>
        <p className="intro">Además de las webs, estoy puliendo estas herramientas. Sin fechas inventadas: cuando estén listas para enseñarlas en persona, lo sabrás por aquí.</p>
        <div className="grid grid3">
          {futuras.map(f=>(
            <article key={f.n} className="card proyecto">
              <div className="proyecto-img"><img src={f.img} alt={f.alt} loading="lazy"/><span className="estado">En camino</span></div>
              <div className="proyecto-cuerpo"><h3>{f.n}</h3><p>{f.d}</p></div>
            </article>))}
        </div>
      </section>

      <section id="como">
        <p className="kicker">Sin complicaciones</p>
        <h2>Así de fácil lo hacemos</h2>
        <div className="grid grid3">
          {pasos.map(([n,t,d])=>(
            <article key={n} className="card paso"><span className="paso-n">{n}</span><h3>{t}</h3><p>{d}</p></article>))}
        </div>
      </section>

      <section id="sobre" className="sobre">
        <div>
          <p className="kicker">Quién soy</p>
          <h2>Hola, soy Antonio</h2>
          <p>Vivo en La Carlota. Tengo el Grado Medio de Informática, que saqué con matrícula, y ahora estoy estudiando el Grado Superior de Desarrollo de Aplicaciones Web en ILERNA. developez es mi manera de empezar a trabajar en lo mío haciendo las cosas bien con los negocios de la zona.</p>
          <p>No soy una agencia ni tengo comerciales. Si me escribes, te contesto yo. Y si algo no te hace falta, te lo digo y no te lo vendo. Lo que busco es que los primeros clientes queden contentos y me recomienden, que en un pueblo eso vale más que cualquier anuncio.</p>
        </div>
        <img src={taberna} alt="Móvil con la web de un bar sobre una mesa de madera" loading="lazy"/>
      </section>

      <section id="lista" className="lista">
        <p className="kicker">Enero de 2027</p>
        <h2>¿Te apunto en la lista?</h2>
        <p>Cuéntame qué negocio tienes y qué te gustaría mejorar. Te apunto sin compromiso, te preparo una demo para que la veas, y en enero empezamos con quien esté en la lista. Hasta entonces no cobro nada: primero me doy de alta como autónomo y luego facturo como es debido.</p>
        <div className="cta">
          <a className="btn" href={waLink}>{WHATSAPP ? 'Escribirme por WhatsApp' : 'Escribirme por correo'}</a>
          <a className="btn btn-claro" href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
      </section>
    </main>
    <footer>
      <span className="marca"><Logo/><span>developez</span></span>
      <p>Antonio López Hidalgo · La Carlota (Córdoba) · Empiezo en enero de 2027</p>
      <p className="pie-nota">Hecha por mí, como las que hago para los demás.</p>
    </footer>
    <a className="flotante-wa" href={waLink} target="_blank" rel="noreferrer" aria-label="Escribirme por WhatsApp">💬 WhatsApp</a>
  </>
}
createRoot(document.getElementById('root')).render(<App/>)
