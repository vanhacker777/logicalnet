import LegalLayout from '../components/LegalLayout';

export default function AvisoLegal() {
  return (
    <LegalLayout title="Aviso Legal" updated="diciembre de 2026">
      <section>
        <h2 className="text-xl font-bold text-ink mb-3">1. Identificación del titular</h2>
        <p>
          En cumplimiento de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio
          Electrónico (LSSI-CE), se informa de que el titular del sitio web <strong className="text-ink">logicalnet.es</strong> es:
        </p>
        <ul className="list-disc pl-6 mt-2 space-y-1">
          <li><strong className="text-ink">Titular:</strong> Logical Net</li>
          <li><strong className="text-ink">CIF:</strong> B01900950</li>
          <li><strong className="text-ink">Domicilio:</strong> Avenida de España 52, local 17, Majadahonda, Madrid (España)</li>
          <li><strong className="text-ink">Email:</strong> info@logicalnet.es</li>
          <li><strong className="text-ink">Teléfono:</strong> 601 475 239</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-bold text-ink mb-3">2. Objeto</h2>
        <p>
          El presente aviso legal regula el acceso y uso del sitio web logicalnet.es, del que es titular Logical Net.
          La navegación por este sitio web atribuye la condición de usuario e implica la aceptación plena y sin reservas
          de todas las disposiciones incluidas en este aviso legal.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-ink mb-3">3. Condiciones de acceso y uso</h2>
        <p>
          El usuario se compromete a hacer un uso correcto y lícito del sitio web, de conformidad con la legislación
          vigente, la buena fe y el orden público. Queda prohibido el uso del sitio web con fines ilícitos o lesivos
          para Logical Net o para terceros.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-ink mb-3">4. Propiedad intelectual e industrial</h2>
        <p>
          Todos los contenidos del sitio web (textos, imágenes, logotipos, diseño y código) son titularidad de Logical Net
          o de terceros que han autorizado su uso, y están protegidos por la normativa de propiedad intelectual e industrial.
          Queda prohibida su reproducción, distribución o transformación sin autorización expresa.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-ink mb-3">5. Responsabilidad</h2>
        <p>
          Logical Net no se hace responsable de los daños o perjuicios derivados del uso del sitio web, ni de la
          disponibilidad y continuidad del mismo. El contenido de este sitio tiene carácter meramente informativo y
          no constituye asesoramiento profesional. Los precios indicados son orientativos.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-ink mb-3">6. Enlaces</h2>
        <p>
          Este sitio web puede contener enlaces a sitios web de terceros. Logical Net no asume responsabilidad alguna
          sobre el contenido o las políticas de privacidad de dichos sitios.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-ink mb-3">7. Legislación aplicable y jurisdicción</h2>
        <p>
          El presente aviso legal se rige por la legislación española. Para cualquier controversia derivada del uso del
          sitio web, las partes se someterán a los juzgados y tribunales de Madrid, salvo que la ley disponga otra cosa.
        </p>
      </section>
    </LegalLayout>
  );
}
