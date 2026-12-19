import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import NavbarLight from './components/NavbarLight';
import Hero from './components/Hero';
import SalesFlowDiagram from './components/SalesFlowDiagram';
import CallsWhatsAppAI from './components/CallsWhatsAppAI';
import Services from './components/Services';
import ClientLogos from './components/ClientLogos';
import Testimonials from './components/Testimonials';
import LeadCapture from './components/LeadCapture';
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
    title: 'Logical Net - IA y Automatización para PYMEs | Aumenta tus Ventas',
    description: 'Logical Net: IA, automatización y desarrollo web para PYMEs en España. Aumenta tus ventas y optimiza tu empresa. Diagnóstico gratuito al 601 475 239.',
  },
  '/soporte': {
    title: 'Soporte informático para empresas | Logical Net',
    description: 'Soporte informático para empresas de la Comunidad de Madrid: servidores, NAS Synology, nube, correo y redes. Por horas, con bono de horas o contrato mensual. Llama al 601 475 239.',
  },
  '/servicios': {
    title: 'IA, automatización y desarrollo web para empresas | Logical Net',
    description: 'Automatización con IA, bots inteligentes, desarrollo web, marketing digital y software a medida para empresas. Solicita un diagnóstico gratuito.',
  },
  '/sobre-nosotros': {
    title: 'Sobre Logical Net | Más de 20 años en IT para empresas',
    description: 'Conoce a Logical Net: un equipo especializado en IA, desarrollo web y soporte IT para PYMEs, con más de 20 años de experiencia.',
  },
  '/faq': {
    title: 'Preguntas frecuentes | Logical Net',
    description: 'Resolvemos las dudas más habituales sobre nuestros servicios de IA, automatización, desarrollo web y soporte IT.',
  },
  '/contacto': {
    title: 'Contacto | Logical Net',
    description: 'Contacta con Logical Net: llama al 601 475 239, escríbenos por WhatsApp o envíanos el formulario. Diagnóstico gratuito y sin compromiso.',
  },
  '/portfolio': {
    title: 'Portfolio de proyectos | Logical Net',
    description: 'Proyectos de Logical Net: webs, aplicaciones y sistemas de gestión para empresas. Soluciones reales que transforman negocios.',
  },
  '/blog': {
    title: 'Blog de IA, automatización y tecnología | Logical Net',
    description: 'Artículos sobre inteligencia artificial, automatización, nube, ciberseguridad y desarrollo web para empresas.',
  },
  '/precios': {
    title: 'Precios y tarifas | Logical Net',
    description: 'Tarifas claras de soporte IT, asistentes de IA, desarrollo web y SEO para empresas. Precios orientativos y presupuesto cerrado sin compromiso.',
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

const defaultMeta = { title: 'Logical Net', description: 'IA, automatización, desarrollo web y soporte IT para empresas.' };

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
