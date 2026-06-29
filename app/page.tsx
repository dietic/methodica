import Link from "next/link";
import ContactForm from "./components/ContactForm";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": "https://methodica.pe/#organization",
      name: "Methodica",
      url: "https://methodica.pe",
      mainEntityOfPage: "https://methodica.pe/#webpage",
      logo: "https://methodica.pe/icon.png",
      image: "https://methodica.pe/og-image.png",
      description:
        "Consultoría de gestión empresarial para startups y empresas de servicios en Perú. Diseñamos y operamos la estructura, procesos y gestión administrativa — con respaldo contable y legal vía aliados estratégicos.",
      telephone: "+51956285469",
      email: "hola@methodica.pe",
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lima",
        addressCountry: "PE",
      },
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+51956285469",
          email: "hola@methodica.pe",
          contactType: "sales",
          areaServed: "PE",
          availableLanguage: ["es"],
          url: "https://wa.me/51956285469",
        },
      ],
      areaServed: {
        "@type": "Country",
        name: "Perú",
      },
      serviceType: [
        "Consultoría de Gestión Empresarial",
        "Estructura y Organización Empresarial",
        "Gestión Administrativa y Operativa",
        "Optimización de Procesos Empresariales",
      ],
      knowsLanguage: "es",
      slogan: "Tu equipo completo. Sin el costo de un departamento interno.",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Servicios de Methodica",
        itemListElement: [
          {
            "@type": "Offer",
            url: "https://methodica.pe/#servicios",
            areaServed: {
              "@type": "Country",
              name: "Perú",
            },
            itemOffered: {
              "@type": "Service",
              "@id": "https://methodica.pe/#servicio-optimizacion-procesos",
              name: "Optimización de Procesos",
              description:
                "Analizamos y rediseñamos tus flujos de trabajo actuales para eliminar cuellos de botella, reducir errores y maximizar la productividad de tu equipo.",
              provider: {
                "@id": "https://methodica.pe/#organization",
              },
              areaServed: {
                "@type": "Country",
                name: "Perú",
              },
            },
          },
          {
            "@type": "Offer",
            url: "https://methodica.pe/#servicios",
            areaServed: {
              "@type": "Country",
              name: "Perú",
            },
            itemOffered: {
              "@type": "Service",
              "@id": "https://methodica.pe/#servicio-gestion-estrategica-administrativa",
              name: "Gestión Estratégica y Administrativa",
              description:
                "Nos convertimos en tu brazo derecho administrativo. Organizamos la estructura de tu empresa, desde la gestión de proveedores hasta el control de flujos de caja.",
              provider: {
                "@id": "https://methodica.pe/#organization",
              },
              areaServed: {
                "@type": "Country",
                name: "Perú",
              },
            },
          },
          {
            "@type": "Offer",
            url: "https://methodica.pe/#servicios",
            areaServed: {
              "@type": "Country",
              name: "Perú",
            },
            itemOffered: {
              "@type": "Service",
              "@id": "https://methodica.pe/#servicio-asesoria-contable-tributaria",
              name: "Asesoría Contable y Tributaria",
              description:
                "A través de nuestra red de aliados estratégicos, garantizamos que tu empresa cumpla con todas las normativas tributarias de manera eficiente y puntual.",
              provider: {
                "@id": "https://methodica.pe/#organization",
              },
              areaServed: {
                "@type": "Country",
                name: "Perú",
              },
            },
          },
        ],
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://methodica.pe/#website",
      name: "Methodica",
      url: "https://methodica.pe",
      publisher: {
        "@id": "https://methodica.pe/#organization",
      },
      inLanguage: "es-PE",
    },
    {
      "@type": "WebPage",
      "@id": "https://methodica.pe/#webpage",
      url: "https://methodica.pe",
      name: "Methodica — Consultoría de Gestión Empresarial en Perú",
      description:
        "Diseñamos y operamos la estructura, procesos y gestión administrativa de startups y empresas de servicios en Perú. Tu equipo completo sin un departamento interno.",
      isPartOf: {
        "@id": "https://methodica.pe/#website",
      },
      about: {
        "@id": "https://methodica.pe/#organization",
      },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: "https://methodica.pe/og-image.png",
        width: 1200,
        height: 630,
      },
      inLanguage: "es-PE",
      potentialAction: {
        "@type": "ContactAction",
        target: "https://methodica.pe/#contacto",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://methodica.pe/#breadcrumbs",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Methodica",
          item: "https://methodica.pe",
        },
      ],
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* NAV */}
      <nav className="nav" aria-label="Navegación principal">
        <div className="container nav__inner">
          <Link href="/" className="nav__logo">
            methodica<span>.</span>
          </Link>
          <ul className="nav__links">
            <li>
              <Link href="#servicios">Servicios</Link>
            </li>
            <li>
              <Link
                href="#contacto"
                className="btn btn--vermillion"
                style={{ padding: "0.8rem 1.8rem", fontSize: "0.65rem" }}
              >
                Consulta Gratuita
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      <main>
        {/* HERO */}
        <section className="hero" aria-labelledby="hero-heading">
          <div className="container">
            <div className="hero__grid">
              <div className="hero__left">
                <h1 id="hero-heading" className="hero__headline animate-fade-in">
                  <span className="hero__line-1">CRECE</span>{" "}
                  <span className="hero__line-2">con orden, claridad y</span>{" "}
                  <span className="hero__line-3">
                    CONFIANZA<span className="hero__dot">.</span>
                  </span>
                </h1>
              </div>
              <div className="hero__right animate-fade-in animate-delay-2">
                <p className="hero__sub">
                  Outsourcing administrativo para startups y empresas de
                  servicios.
                </p>
                <Link href="#contacto" className="btn btn--vermillion">
                  Agendar Consulta Gratuita
                </Link>
              </div>
            </div>
          </div>
        </section>

        <div className="container">
          <hr className="hero-divider" />
        </div>

        {/* SERVICES */}
        <section
          className="services"
          id="servicios"
          aria-labelledby="services-heading"
        >
          <div className="container">
            <div className="services__header">
              <span className="services__label">Pilares de Gestión</span>
              <h2 id="services-heading" className="services__title">
                Tu equipo completo.{" "}
                <span className="services__title-light">
                  Sin el costo de un departamento interno.
                </span>
              </h2>
            </div>

            <div className="services__grid">
              <article className="service">
                <span className="service__number" aria-hidden="true">
                  01
                </span>
                <h3 className="service__name">Optimización de Procesos</h3>
                <p className="service__desc">
                  Analizamos y rediseñamos tus flujos de trabajo actuales para
                  eliminar cuellos de botella, reducir errores y maximizar la
                  productividad de tu equipo.
                </p>
              </article>

              <article className="service">
                <span className="service__number" aria-hidden="true">
                  02
                </span>
                <h3 className="service__name">
                  Gestión Estratégica y Administrativa
                </h3>
                <p className="service__desc">
                  Nos convertimos en tu brazo derecho administrativo.
                  Organizamos la estructura de tu empresa, desde la gestión
                  de proveedores hasta el control de flujos de caja.
                </p>
              </article>

              <article className="service">
                <span className="service__number" aria-hidden="true">
                  03
                </span>
                <h3 className="service__name">
                  Asesoría Contable y Tributaria
                </h3>
                <p className="service__desc">
                  A través de nuestra red de aliados estratégicos, garantizamos
                  que tu empresa cumpla con todas las normativas tributarias de
                  manera eficiente y puntual.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* FINAL CTA + CONTACT FORM */}
        <section
          className="final-cta"
          id="contacto"
          aria-labelledby="cta-heading"
        >
          <div className="container">
            <div className="final-cta__split">
              <div className="final-cta__left">
                <h2 id="cta-heading" className="final-cta__text">
                  <span className="light">El momento de ordenar tu empresa es</span>{" "}
                  AHORA<span className="text-vermillion">.</span>
                </h2>
                <p className="final-cta__sub">
                  Agenda una consulta gratuita y descubre cómo podemos
                  transformar tu operación en las próximas semanas.
                </p>
              </div>
              <div className="final-cta__right">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container">
          <div className="footer__grid">
            <div>
              <Link href="/" className="footer__logo">
                methodica<span>.</span>
              </Link>
              <p className="footer__desc">
                Consultoría de gestión empresarial para startups y empresas de
                servicios.
              </p>
            </div>

            <div>
              <p className="footer__col-title">Servicios</p>
              <ul className="footer__links">
                <li>
                  <Link href="#servicios">Optimización de Procesos</Link>
                </li>
                <li>
                  <Link href="#servicios">
                    Gestión Estratégica y Administrativa
                  </Link>
                </li>
                <li>
                  <Link href="#servicios">Asesoría Contable y Tributaria</Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="footer__col-title">Empresa</p>
              <ul className="footer__links">
                <li>
                  <Link href="#contacto">Consulta Gratuita</Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="footer__col-title">Contacto</p>
              <ul className="footer__links">
                <li>
                  <a href="mailto:hola@methodica.pe">hola@methodica.pe</a>
                </li>
                <li>
                  <a
                    href="https://wa.me/51956285469"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer__bottom">
            <p className="footer__copy">
              &copy; 2026 Methodica. Todos los derechos reservados.
            </p>
            <div className="footer__legal"></div>
          </div>
        </div>
      </footer>
    </>
  );
}
