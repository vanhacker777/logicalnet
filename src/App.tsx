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
import Reviews from './components/Reviews';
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
import ZonaLocal from './pages/ZonaLocal';
import { serviciosSoporte } from './data/soporte';
import { serviciosGenerales } from './data/servicios';
import { zonas } from './data/zonas';
import { blogPosts } from './data/blog';

// Title, description and canonical address of each page. `scripts/prerender.mjs`
// writes the same data into the static HTML of every route.
export const pageMeta: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Logical Net | Soporte informático, web y marketing digital en Majadahonda y Madrid',
    description: 'Soporte informático, web y marketing digital para PYMEs, autónomos y pequeños negocios de Majadahonda, Madrid y toda la Comunidad de Madrid. Diagnóstico gratuito al 601 475 239.',
  },
  '/soporte': {
    title: 'Soporte informático para empresas en Majadahonda y Madrid | Logical Net',
    description: 'Soporte informático para negocios de Majadahonda y la Comunidad de Madrid: ordenadores, WiFi, correo, archivos y copias de seguridad. Por horas, bono de horas o cuota mensual. Llama al 601 475 239.',
  },
  '/servicios': {
    title: 'Web, marketing digital y automatización para negocios en Madrid | Logical Net',
    description: 'Webs, presencia en Google, WhatsApp y llamadas atendidas, automatizaciones y programas a medida para PYMEs, autónomos y pequeños negocios de Madrid. Diagnóstico gratuito.',
  },
  '/sobre-nosotros': {
    title: 'Conócenos | Más de 20 años ayudando a pequeños negocios | Logical Net',
    description: 'Logical Net es una empresa de Majadahonda que ayuda a PYMEs, autónomos y pequeños negocios a crecer con soluciones sencillas y cercanas.',
  },
  '/faq': {
    title: 'Preguntas frecuentes | Logical Net',
    description: 'Resolvemos las dudas más habituales sobre cómo ayudamos a PYMEs, autónomos y pequeños negocios.',
  },
  '/contacto': {
    title: 'Contacto | Soporte informático y soluciones digitales en Majadahonda | Logical Net',
    description: 'Cuéntanos qué necesita tu negocio en Majadahonda o Madrid: llámanos al 601 475 239, escríbenos por WhatsApp o envíanos el formulario. Diagnóstico gratuito y sin compromiso.',
  },
  '/portfolio': {
    title: 'Proyectos realizados | Logical Net',
    description: 'Proyectos reales para PYMEs, autónomos y pequeños negocios: comercio, salud, turismo y servicios.',
  },
  '/blog': {
    title: 'Consejos para hacer crecer tu negocio | Logical Net',
    description: 'Ideas sencillas para conseguir más clientes, atender mejor y ahorrar tiempo en tu negocio.',
  },
  '/precios': {
    title: 'Precios | Atención con IA desde 199 €/mes y soporte informático | Logical Net',
    description: 'Tarifas claras para negocios de Majadahonda y Madrid: atención con IA desde 199 €/mes, soporte informático, webs y presencia en Google. Presupuesto cerrado sin compromiso.',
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
  ...Object.fromEntries(
    zonas.map((z) => [`/zonas/${z.slug}`, { title: z.metaTitle, description: z.metaDescription }]),
  ),
  ...Object.fromEntries(
    blogPosts.map((b) => [`/blog/${b.slug}`, { title: `${b.title} | Logical Net`, description: b.excerpt }]),
  ),
};

const defaultMeta = { title: 'Logical Net', description: 'Soporte informático, web y marketing digital para PYMEs, autónomos y pequeños negocios.' };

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
            <Reviews />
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
        <Route path="/zonas/:slug" element={<ZonaLocal />} />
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
