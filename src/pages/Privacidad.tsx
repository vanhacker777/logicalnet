import LegalLayout from '../components/LegalLayout';

export default function Privacidad() {
  return (
    <LegalLayout title="Política de Privacidad" updated="diciembre de 2026">
      <section>
        <h2 className="text-xl font-bold text-ink mb-3">1. Responsable del tratamiento</h2>
        <p>De conformidad con el Reglamento (UE) 2016/679 (RGPD) y la LOPDGDD 3/2018, el responsable del tratamiento de sus datos personales es:</p>
        <ul className="list-disc pl-6 mt-2 space-y-1">
          <li><strong className="text-ink">Responsable:</strong> Logical Net</li>
          <li><strong className="text-ink">CIF:</strong> B01900950</li>
          <li><strong className="text-ink">Domicilio:</strong> Avenida de España 52, local 17, Majadahonda, Madrid (España)</li>
          <li><strong className="text-ink">Email:</strong> info@logicalnet.es</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-bold text-ink mb-3">2. Finalidad del tratamiento</h2>
        <p>
          Tratamos los datos personales que nos facilita (nombre, email, teléfono y el contenido de su mensaje) con las
          siguientes finalidades:
        </p>
        <ul className="list-disc pl-6 mt-2 space-y-1">
          <li>Atender sus solicitudes de información, presupuesto o diagnóstico.</li>
          <li>Gestionar la relación comercial y prestar los servicios contratados.</li>
          <li>Enviarle comunicaciones relacionadas con su solicitud.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-bold text-ink mb-3">3. Legitimación</h2>
        <p>
          La base legal para el tratamiento de sus datos es su consentimiento (art. 6.1.a RGPD), así como la ejecución
          de un contrato o de medidas precontractuales (art. 6.1.b RGPD) cuando solicita nuestros servicios.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-ink mb-3">4. Conservación de los datos</h2>
        <p>
          Los datos se conservarán mientras se mantenga la relación comercial o durante el tiempo necesario para atender
          su solicitud y, en su caso, durante los plazos legales de prescripción de responsabilidades.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-ink mb-3">5. Destinatarios de los datos</h2>
        <p>
          No cedemos sus datos a terceros, salvo obligación legal. Los formularios se gestionan a través de proveedores
          de servicios (Formspree) que actúan como encargados del tratamiento y cumplen el RGPD.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-ink mb-3">6. Derechos del usuario</h2>
        <p>Puede ejercer en cualquier momento sus derechos de acceso, rectificación, supresión, oposición, limitación del tratamiento y portabilidad, así como retirar su consentimiento, escribiendo a:</p>
        <ul className="list-disc pl-6 mt-2 space-y-1">
          <li><strong className="text-ink">Email:</strong> info@logicalnet.es</li>
          <li><strong className="text-ink">Dirección:</strong> Avenida de España 52, local 17, Majadahonda, Madrid</li>
        </ul>
        <p className="mt-2">
          Asimismo, tiene derecho a presentar una reclamación ante la Agencia Española de Protección de Datos (AEPD)
          en www.aepd.es si considera que sus datos no se han tratado correctamente.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-ink mb-3">7. Seguridad</h2>
        <p>
          Adoptamos las medidas técnicas y organizativas necesarias para proteger sus datos personales frente a accesos
          no autorizados, pérdida o alteración, de acuerdo con la normativa vigente.
        </p>
      </section>
    </LegalLayout>
  );
}
