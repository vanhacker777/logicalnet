import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import TopBar from './components/TopBar';
import NavbarLight from './components/NavbarLight';
import Hero from './components/Hero';
import SalesFlowDiagram from './components/SalesFlowDiagram';
import CallsWhatsAppAI from './components/CallsWhatsAppAI';
import Services from './components/Services';
import ClientLogos from './components/ClientLogos';
import Testimonials from './components/Testimonials';
import LeadCapture from './components/LeadCapture';
import LatestArticles from './components/LatestArticles';
import CtaBanner from './components/CtaBanner';
import Footer from './components/Footer';
import WhatsAppChat from './components/WhatsAppChat';
import PhoneButton from './components/PhoneButton';
import MobileCtaBar from './components/MobileCtaBar';
import BackToTop from './components/BackToTop';
import Portfolio from './pages/Portfolio';
import PortfolioDetail from './pages/PortfolioDetail';
import Blog from './pages/Blog';
import BlogArticle from './pages/BlogArticle';
import Servicios from './pages/Servicios';
import ServicioGeneral from './pages/ServicioGeneral';
import Soporte from './pages/Soporte';
import SobreNosotros from './pages/SobreNosotros';
import FaqPage from './pages/FaqPage';
import ContactoPage from './pages/ContactoPage';
import Precios from './pages/Precios';
import AvisoLegal from './pages/AvisoLegal';
import Privacidad from './pages/Privacidad';
import Cookies from './pages/Cookies';
import NotFound from './pages/NotFound';
import ServicioSoporte from './pages/ServicioSoporte';
import { serviciosSoporte } from './data/soporte';
import { serviciosGenerales } from './data/servicios';

// Title, description and canonical address of each page. `scripts/prerender.mjs`
// writes the same data into the static HTML of every route.
export const pageMeta: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Logical Net | Más clientes y menos tareas para tu negocio',
    description: 'Ayudamos a hostelería, farmacias, tiendas y pequeñas empresas a conseguir más clientes y ahorrar tiempo: webs, Google, WhatsApp, reservas y soporte informático. Diagnóstico gratuito al 601 475 239.',
  },
  '/soporte': {
    title: 'Soporte informático para tu negocio | Logical Net',
    description: 'Ordenadores, WiFi, correo, archivos y copias de seguridad para negocios de la Comunidad de Madrid. Por horas, con bono de horas o cuota mensual. Llama al 601 475 239.',
  },
  '/servicios': {
    title: 'Soluciones para tu negocio: más clientes y menos tareas | Logical Net',
    description: 'Webs, presencia en Google, WhatsApp y llamadas atendidas, automatizaciones y programas a medida para hostelería, farmacias, tiendas y pequeñas empresas. Diagnóstico gratuito.',
  },
  '/sobre-nosotros': {
    title: 'Conócenos | Más de 20 años ayudando a pequeños negocios | Logical Net',
    description: 'Logical Net es una empresa de Majadahonda que ayuda a hostelería, farmacias, tiendas y PYMEs a crecer con soluciones sencillas y cercanas.',
  },
  '/faq': {
    title: 'Preguntas frecuentes | Logical Net',
    description: 'Resolvemos las dudas más habituales sobre cómo ayudamos a hostelería, farmacias, tiendas y pequeñas empresas.',
  },
  '/contacto': {
    title: 'Contacto | Hablemos de tu negocio | Logical Net',
    description: 'Cuéntanos qué necesita tu negocio: llámanos al 601 475 239, escríbenos por WhatsApp o envíanos el formulario. Diagnóstico gratuito y sin compromiso.',
  },
  '/portfolio': {
    title: 'Proyectos realizados | Logical Net',
    description: 'Negocios como el tuyo en los que hemos trabajado: hostelería, salud, turismo, tiendas, servicios y pequeñas empresas.',
  },
  '/blog': {
    title: 'Consejos para hacer crecer tu negocio | Logical Net',
    description: 'Ideas sencillas para conseguir más clientes, atender mejor y ahorrar tiempo en tu negocio.',
  },
  '/precios': {
    title: 'Precios y tarifas | Logical Net',
    description: 'Tarifas claras de soporte informático, atención de llamadas y WhatsApp, webs y presencia en Google para tu negocio. Presupuesto cerrado sin compromiso.',
  },
  '/aviso-legal': {
    title: 'Aviso Legal | Logical Net',
    description: 'Aviso legal del sitio web logicalnet.es: titularidad, condiciones de uso y responsabilidad.',
  },
  '/privacidad': {
    title: 'Política de Privacidad | Logical Net',
    description: 'Cómo tratamos tus datos personales conforme al RGPD. Derechos, finalidades y contacto.',
  },
  '/cookies': {
    title: 'Política de Cookies | Logical Net',
    description: 'Qué cookies utilizamos en logicalnet.es y cómo gestionarlas desde tu navegador.',
  },
  ...Object.fromEntries(
    serviciosSoporte.map((s) => [`/soporte/${s.slug}`, { title: s.metaTitle, description: s.metaDescription }]),
  ),
  ...Object.fromEntries(
    serviciosGenerales.map((s) => [`/servicios/${s.slug}`, { title: s.metaTitle, description: s.metaDescription }]),
  ),
};

const defaultMeta = { title: 'Logical Net', description: 'Ayudamos a hostelería, farmacias, tiendas y pequeñas empresas a conseguir más clientes y ahorrar tiempo.' };

function usePageMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    // A new page must start at the top; "instant" overrides the page's smooth scrolling.
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    const meta = pageMeta[pathname] ?? defaultMeta;
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = `https://logicalnet.es${pathname}`;

    // Track the page view in Google Analytics (SPA navigation).
    const gtag = (window as { gtag?: (...args: unknown[]) => void }).gtag;
    if (gtag) {
      gtag('event', 'page_view', {
        page_title: meta.title,
        page_path: pathname,
        page_location: window.location.href,
      });
    }
  }, [pathname]);
}

// The whole site uses the light theme and the floating header.
export function Shell() {
  usePageMeta();

  return (
    <div className="min-h-screen theme-dark">
      <TopBar />
      <NavbarLight />
      <Routes>
        <Route path="/" element={
          <>
            <Hero />
            <SalesFlowDiagram />
            <CallsWhatsAppAI />
            <Services />
            <ClientLogos />
            <Testimonials />
            <LatestArticles />
            <LeadCapture />
            <CtaBanner />
          </>
        } />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/servicios/diseno-web" element={<Navigate to="/servicios/desarrollo-web" replace />} />
        <Route path="/servicios/:slug" element={<ServicioGeneral />} />
        <Route path="/soporte" element={<Soporte />} />
        <Route path="/soporte/:slug" element={<ServicioSoporte />} />
        <Route path="/sobre-nosotros" element={<SobreNosotros />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/contacto" element={<ContactoPage />} />
        <Route path="/precios" element={<Precios />} />
        <Route path="/aviso-legal" element={<AvisoLegal />} />
        <Route path="/privacidad" element={<Privacidad />} />
        <Route path="/cookies" element={<Cookies />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/portfolio/:id" element={<PortfolioDetail />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogArticle />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <WhatsAppChat />
      <PhoneButton />
      <MobileCtaBar />
      <BackToTop />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  );
}
