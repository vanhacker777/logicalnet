import { Link } from 'react-router-dom';
import CtaBanner from '../components/CtaBanner';
import PageHero from '../components/PageHero';

type Plan = {
  nombre: string;
  precio: string;
  unidad?: string;
  features: string[];
  destacado?: boolean;
};

type Seccion = {
  titulo: string;
  desc: string;
  planes: Plan[];
};

const secciones: Seccion[] = [
  {
    titulo: 'Soporte informático para tu negocio',
    desc: 'Ordenadores, WiFi, correo, archivos y copias de seguridad. Para que todo funcione sin sustos.',
    planes: [
      {
        nombre: 'Por horas',
        precio: '45 €',
        unidad: '/hora',
        features: ['45 €/h en remoto', '60 €/h presencial', 'Sin permanencia', 'Comunidad de Madrid'],
      },
      {
        nombre: 'Bono de horas',
        precio: '420 €',
        unidad: 'bono 10 h',
        features: ['Bono 10 h: 420 € (42 €/h)', 'Bono 20 h: 780 € (39 €/h)', 'Las horas no caducan', 'Ideal para empezar'],
      },
      {
        nombre: 'Cuota mensual',
        precio: 'desde 25 €',
        unidad: '/equipo/mes',
        features: ['Desde 25 € por equipo al mes', 'Negocio pequeño (hasta 10 puestos): 250–450 €/mes', 'Atención remota ilimitada', 'Prioridad cuando algo falla'],
        destacado: true,
      },
    ],
  },
  {
    titulo: 'Atención a tus clientes',
    desc: 'Que ninguna llamada o WhatsApp se quede sin respuesta. También cuando estás ocupado o cerrado.',
    planes: [
      {
        nombre: 'WhatsApp atendido',
        precio: 'desde 99 €',
        unidad: '/mes',
        features: ['Responde 24/7', 'Alta: 490 €', 'Respuestas, carta o catálogo y reservas', 'Aviso a tu equipo cuando hace falta'],
      },
      {
        nombre: 'Llamadas atendidas',
        precio: 'desde 149 €',
        unidad: '/mes',
        features: ['Contesta y toma reservas o citas', 'Voz natural', 'Resumen de cada llamada'],
      },
      {
        nombre: 'Llamadas + WhatsApp',
        precio: 'desde 199 €',
        unidad: '/mes',
        features: ['Todo en uno', 'Máxima atención', 'Un solo servicio para ambos canales'],
        destacado: true,
      },
      {
        nombre: 'Ayudante a medida',
        precio: 'desde 2.900 €',
        unidad: '+ 149 €/mes',
        features: ['Se adapta a tu negocio', 'Reservas, avisos y seguimiento', 'Supervisión humana', 'Hecho para ti'],
      },
    ],
  },
  {
    titulo: 'Web para tu negocio',
    desc: 'Webs claras y atractivas, pensadas para que te llamen, te escriban o hagan un pedido.',
    planes: [
      {
        nombre: 'Página sencilla',
        precio: 'desde 800 €',
        unidad: 'proyecto',
        features: ['1 página clara y atractiva', 'Perfecta en el móvil', 'Botones de llamar y WhatsApp'],
      },
      {
        nombre: 'Web de tu negocio',
        precio: '1.500 – 3.500 €',
        unidad: 'proyecto',
        features: ['5–8 páginas', 'Diseño a medida', 'Preparada para Google', 'Fácil de actualizar'],
      },
      {
        nombre: 'Tienda online',
        precio: 'desde 3.000 €',
        unidad: 'proyecto',
        features: ['Catálogo y carrito', 'Pagos seguros', 'Gestión de pedidos'],
      },
      {
        nombre: 'Mantenimiento web',
        precio: 'desde 49 €',
        unidad: '/mes',
        features: ['Cambios y actualizaciones', 'Copias de seguridad', 'Ayuda cuando la necesites'],
      },
    ],
  },
  {
    titulo: 'Que te encuentren en Google',
    desc: 'Más visibilidad en tu zona y campañas para atraer clientes.',
    planes: [
      {
        nombre: 'Ficha de Google y SEO local',
        precio: 'desde 350 €',
        unidad: '/mes',
        features: ['Ficha de Google optimizada', 'Reseñas y presencia en tu zona', 'Primeras posiciones en búsquedas locales'],
      },
      {
        nombre: 'SEO nacional',
        precio: 'desde 900 €',
        unidad: '/mes',
        features: ['Contenido y enlaces', 'Mejoras en tu web', 'Informes mensuales'],
      },
      {
        nombre: 'Anuncios en Google y redes',
        precio: 'desde 500 €',
        unidad: '/mes + inversión',
        features: ['Campañas para atraer clientes', 'Enfocadas a tu zona', 'Revisión y mejora cada mes'],
      },
    ],
  },
];

export default function Precios() {
  return (
    <div className="theme-dark min-h-screen">
      <PageHero
        eyebrow="Precios"
        title={<>Tarifas <span className="text-primary">claras</span> y sin sorpresas</>}
        description="Atención con IA desde 199 €/mes, soporte informático, web y presencia en Google. Precios orientativos para que sepas por dónde empezar, con presupuesto cerrado y sin compromiso."
      >
        <div className="flex flex-wrap items-center justify-center gap-4 mt-10">
          <a href="tel:+34601475239" className="btn-accent px-8 py-3.5 rounded-full text-base font-bold transition-all duration-300 hover:shadow-lg hover:shadow-accent/40 inline-flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" /></svg>
            Llamar al 601 475 239
          </a>
          <Link to="/contacto" className="btn-secondary px-8 py-3.5 rounded-full text-base font-semibold transition-all duration-300">
            Pedir presupuesto
          </Link>
        </div>
      </PageHero>

      {secciones.map((seccion, i) => (
        <section key={seccion.titulo} className={`py-16 ${i % 2 === 0 ? '' : 'section-band'}`}>
          <div className="max-w-6xl mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-ink tracking-tight">{seccion.titulo}</h2>
              <p className="text-body mt-4 max-w-2xl mx-auto">{seccion.desc}</p>
            </div>

            <div className={`grid gap-6 ${seccion.planes.length === 3 ? 'md:grid-cols-3' : 'sm:grid-cols-2 lg:grid-cols-4'}`}>
              {seccion.planes.map((plan) => (
                <div
                  key={plan.nombre}
                  className={`glass-card rounded-3xl p-8 flex flex-col border ${plan.destacado ? 'tint-mint' : ''}`}
                >
                  {plan.destacado && (
                    <span className="self-start text-[#0cf387] text-xs font-extrabold tracking-wide uppercase rounded-full bg-[#0cf387]/15 px-3 py-1 mb-4">
                      Recomendado
                    </span>
                  )}
                  <h3 className="text-lg font-bold text-ink mb-4">{plan.nombre}</h3>
                  <div className="mb-6">
                    <span className="text-4xl font-extrabold text-ink">{plan.precio}</span>
                    {plan.unidad && <span className="block text-body text-sm mt-1">{plan.unidad}</span>}
                  </div>
                  <ul className="space-y-3 mb-8 flex-1">
                    {plan.features.map((f) => (
                      <li key={f} className="flex gap-2.5 text-body text-sm">
                        <svg className="w-5 h-5 text-[#0cf387] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/contacto"
                    className={`${plan.destacado ? 'btn-accent' : 'btn-secondary'} text-center px-6 py-3 rounded-full text-sm font-bold transition-all duration-300`}
                  >
                    Pedir presupuesto
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      <p className="text-center text-body text-sm py-8 max-w-2xl mx-auto px-6">
        Todos los precios son orientativos y no incluyen IVA. El presupuesto final depende de tu caso concreto.
      </p>

      <CtaBanner title="¿Hablamos de tu negocio?" subtitle="Te escuchamos, lo vemos juntos y te damos un presupuesto cerrado sin compromiso." />
    </div>
  );
}
