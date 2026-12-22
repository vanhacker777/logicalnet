import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer border-t border-line pb-24 md:pb-0">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="sm:col-span-2 lg:col-span-2">
            <div className="mb-4">
              <img src="/logo.png" alt="Logical Net" className="h-10 w-auto brightness-0 invert" />
            </div>
            <p className="text-body leading-relaxed mb-6 max-w-sm text-sm">
              Ayudamos a hostelería, farmacias, tiendas y pequeñas empresas a conseguir más clientes, atender mejor y ahorrar tiempo. Soluciones sencillas, explicadas sin tecnicismos.
            </p>
            <div className="flex flex-col gap-2 mb-6 text-sm">
              <a href="tel:+34601475239" className="text-body hover:text-ink transition-colors flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" /></svg>
                601 475 239
              </a>
              <a href="https://wa.me/34601475239" target="_blank" rel="noopener noreferrer" className="text-body hover:text-ink transition-colors flex items-center gap-2">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                WhatsApp
              </a>
              <a href="mailto:info@logicalnet.es" className="text-body hover:text-ink transition-colors flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" /></svg>
                info@logicalnet.es
              </a>
              <p className="text-body flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                Lun-Vie 9:00-18:00 · WhatsApp siempre disponible
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-ink font-semibold mb-4 text-sm">Soluciones</h3>
            <ul className="space-y-3">
              <li><Link to="/servicios/desarrollo-web" className="text-body hover:text-ink text-sm transition-colors">Webs que atraen clientes</Link></li>
              <li><Link to="/servicios/seo-google-ads" className="text-body hover:text-ink text-sm transition-colors">Aparecer en Google</Link></li>
              <li><Link to="/servicios/llamadas-ia" className="text-body hover:text-ink text-sm transition-colors">Llamadas y WhatsApp atendidos</Link></li>
              <li><Link to="/servicios/ia-automatizacion" className="text-body hover:text-ink text-sm transition-colors">Ahorrar tiempo con automatizaciones</Link></li>
              <li><Link to="/servicios/marketing-digital" className="text-body hover:text-ink text-sm transition-colors">Más clientes con campañas</Link></li>
              <li><Link to="/soporte" className="text-body hover:text-ink text-sm transition-colors">Soporte informático cercano</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-ink font-semibold mb-4 text-sm">Conócenos</h3>
            <ul className="space-y-3">
              <li><Link to="/portfolio" className="text-body hover:text-ink text-sm transition-colors">Proyectos realizados</Link></li>
              <li><Link to="/precios" className="text-body hover:text-ink text-sm transition-colors">Precios</Link></li>
              <li><Link to="/sobre-nosotros" className="text-body hover:text-ink text-sm transition-colors">Sobre nosotros</Link></li>
              <li><Link to="/faq" className="text-body hover:text-ink text-sm transition-colors">Preguntas frecuentes</Link></li>
              <li><Link to="/contacto" className="text-body hover:text-ink text-sm transition-colors">Contacto</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-body/80 text-xs">
            &copy; {currentYear} Logical Net. Todos los derechos reservados.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <Link to="/aviso-legal" className="text-body/80 hover:text-ink transition-colors">Aviso legal</Link>
            <Link to="/privacidad" className="text-body/80 hover:text-ink transition-colors">Privacidad</Link>
            <Link to="/cookies" className="text-body/80 hover:text-ink transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
