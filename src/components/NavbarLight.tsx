import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const navLinks = [
  { label: 'Servicios', href: '/servicios' },
  { label: 'Soporte IT', href: '/soporte' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Blog', href: '/blog' },
  { label: 'Sobre Nosotros', href: '/sobre-nosotros' },
];

// Floating pill header used on the home page (light theme).
export default function NavbarLight() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

  useEffect(() => {
    const check = () => {
      setIsDesktop(window.innerWidth >= 1024);
      setIsTablet(window.innerWidth >= 640);
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const close = () => setIsOpen(false);

  return (
    <header className="fixed top-4 inset-x-0 z-50 px-4">
      <nav className="mx-auto max-w-6xl h-16 rounded-full bg-white/95 backdrop-blur-xl border border-line shadow-[0_8px_30px_rgba(10,27,87,0.10)] pl-5 pr-2 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center shrink-0" onClick={close}>
          <img src="/logo.png" alt="Logical Net" className="h-9 w-auto" />
        </Link>

        {isDesktop && (
          <ul className="flex items-center gap-7">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link to={link.href} className="text-sm font-bold text-ink hover:text-brand transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        )}

        <div className="flex items-center gap-2 shrink-0">
          {isDesktop && (
            <a
              href="tel:+34601475239"
              className="hidden xl:inline-flex items-center gap-2 text-sm font-bold text-ink hover:text-brand transition-colors px-3 py-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
              601 475 239
            </a>
          )}

          {(isDesktop || isTablet) && (
            <Link
              to="/contacto"
              onClick={close}
              className="btn-accent px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 hover:shadow-lg hover:shadow-accent/40"
            >
              Contacto
            </Link>
          )}

          {!isDesktop && (
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={isOpen}
              className="w-11 h-11 rounded-full bg-surface text-ink flex items-center justify-center"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          )}
        </div>
      </nav>

      {isOpen && !isDesktop && (
        <div className="mx-auto max-w-6xl mt-2 rounded-3xl bg-white border border-line shadow-[0_20px_50px_rgba(10,27,87,0.15)] p-4">
          <ul>
            {navLinks.map((link) => (
              <li key={link.href} className="border-b border-line last:border-b-0">
                <Link to={link.href} onClick={close} className="block py-3.5 text-base font-bold text-ink hover:text-brand transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href="tel:+34601475239"
            className="flex items-center gap-2 py-3.5 text-base font-bold text-ink hover:text-brand transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
            </svg>
            601 475 239
          </a>
          {!isTablet && (
            <Link
              to="/contacto"
              onClick={close}
              className="btn-accent block text-center px-6 py-3 rounded-full text-base font-bold transition-all duration-300"
            >
              Contacto
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
