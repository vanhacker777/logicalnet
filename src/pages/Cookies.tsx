import LegalLayout from '../components/LegalLayout';

export default function Cookies() {
  return (
    <LegalLayout title="Política de Cookies" updated="diciembre de 2026">
      <section>
        <h2 className="text-xl font-bold text-ink mb-3">1. Qué son las cookies</h2>
        <p>
          Las cookies son pequeños archivos de texto que se almacenan en su dispositivo al visitar un sitio web.
          Permiten recordar sus preferencias y recopilar información estadística sobre la navegación.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-ink mb-3">2. Cookies que utilizamos</h2>
        <p>Este sitio web utiliza los siguientes tipos de cookies:</p>
        <ul className="list-disc pl-6 mt-2 space-y-1">
          <li>
            <strong className="text-ink">Cookies técnicas:</strong> necesarias para el correcto funcionamiento del sitio
            web. No requieren consentimiento.
          </li>
          <li>
            <strong className="text-ink">Cookies analíticas (Google Analytics):</strong> nos permiten medir el tráfico y
            analizar el uso del sitio web de forma anónima y agregada para mejorar su experiencia. Se instalan solo con
            su consentimiento.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-bold text-ink mb-3">3. Gestión y desactivación de cookies</h2>
        <p>
          Puede configurar su navegador para aceptar o rechazar cookies, o para eliminarlas. La configuración depende
          de cada navegador; puede consultar las instrucciones de su navegador en los siguientes enlaces:
        </p>
        <ul className="list-disc pl-6 mt-2 space-y-1">
          <li>Chrome</li>
          <li>Firefox</li>
          <li>Safari</li>
          <li>Microsoft Edge</li>
        </ul>
        <p className="mt-2">
          La desactivación de las cookies analíticas no impide el uso del sitio web, aunque puede afectar a algunas
          funcionalidades.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-ink mb-3">4. Contacto</h2>
        <p>
          Si tiene dudas sobre esta política de cookies, puede contactar con nosotros en:
          <strong className="text-ink"> info@logicalnet.es</strong>.
        </p>
      </section>
    </LegalLayout>
  );
}
