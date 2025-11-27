import { Helmet } from 'react-helmet-async'

const SEOHead = () => {
  return (
    <Helmet>
      <title>Maestro Abraham Ocampo | Amarres de Amor Efectivos y Brujo Experto en Argentina</title>
      <meta
        name="description"
        content="Maestro Abraham Ocampo, brujo con +40 años de experiencia en amarres de amor efectivos, retorno de pareja, limpiezas espirituales. Resultados reales garantizados. Consulta inmediata por WhatsApp."
      />
      <meta
        name="keywords"
        content="amarres de amor, amarres para mi ex, brujo experto, magia blanca, retorno de pareja, amarres efectivos, brujo en Argentina, limpiezas espirituales, hechizos de amor, magia para el amor, vidente experto, como recuperar a mi ex, amarres de amor que funcionan, amarres de amor urgentes, recuperar ex pareja, volver con mi ex, amarres de amor caseros, brujo para amarrar, trabajos de amor efectivos, amarres rapidos, unir parejas separadas, amarres de amor poderosos, recuperar amor perdido, magia para recuperar pareja, brujo confiable"
      />
      <meta name="author" content="Lic. Abraham Ocampo" />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href="https://www.temploluzyvida.com" />

      {/* Geo Tags for Local SEO */}
      <meta name="geo.region" content="AR" />
      <meta name="geo.placename" content="Argentina" />
      <meta name="geo.position" content="-31.4201;-64.1888" />
      <meta name="ICBM" content="-31.4201, -64.1888" />

      {/* Open Graph */}
      <meta property="og:title" content="Maestro Abraham Ocampo | Amarres de Amor Efectivos" />
      <meta property="og:description" content="Brujo experto con +40 años de experiencia. Amarres de amor efectivos, retorno de pareja y soluciones espirituales reales." />
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://www.temploluzyvida.com" />
      <meta property="og:image" content="https://www.temploluzyvida.com/images/maestro-abraham.jpg" />
      <meta property="og:locale" content="es_AR" />
      <meta property="og:site_name" content="Templo Luz y Vida - Maestro Abraham Ocampo" />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Maestro Abraham Ocampo | Amarres de Amor Efectivos" />
      <meta name="twitter:description" content="Brujo experto con +40 años de experiencia. Resultados reales garantizados." />
      <meta name="twitter:image" content="https://www.temploluzyvida.com/images/maestro-abraham.jpg" />

      {/* Mobile & Theme */}
      <meta name="theme-color" content="#1a0b2e" />
      <meta name="mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />

      {/* Schema.org JSON-LD - Professional Service */}
      <script type="application/ld+json">
        {`
          {
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            "name": "Maestro Abraham Ocampo - Templo Luz y Vida",
            "url": "https://www.temploluzyvida.com",
            "image": "https://www.temploluzyvida.com/images/maestro-abraham.jpg",
            "description": "Brujo y vidente experto especializado en amarres de amor, limpiezas espirituales y protección. Más de 40 años de experiencia con resultados reales.",
            "address": {
              "@type": "PostalAddress",
              "addressCountry": "AR",
              "addressRegion": "Córdoba"
            },
            "telephone": "+54-351-6798793",
            "priceRange": "$$",
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.9",
              "reviewCount": "487",
              "bestRating": "5",
              "worstRating": "1"
            },
            "openingHours": "Mo,Tu,We,Th,Fr,Sa,Su 00:00-23:59",
            "areaServed": [
              {
                "@type": "Country",
                "name": "Argentina"
              },
              {
                "@type": "Place",
                "name": "América Latina"
              },
              {
                "@type": "Country",
                "name": "España"
              },
              {
                "@type": "Country",
                "name": "Estados Unidos"
              }
            ],
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "Servicios Espirituales",
              "itemListElement": [
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Amarres de Amor",
                    "description": "Amarres de amor efectivos para recuperar a tu pareja"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Retorno de Pareja",
                    "description": "Trabajos especializados para el retorno de tu ser amado"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Limpiezas Espirituales",
                    "description": "Limpiezas profundas para eliminar energías negativas"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Trabajos Espirituales",
                    "description": "Servicios espirituales personalizados según tus necesidades"
                  }
                }
              ]
            }
          }
        `}
      </script>

      {/* Schema.org JSON-LD - FAQPage */}
      <script type="application/ld+json">
        {`
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "¿Cuánto tiempo tarda en hacer efecto un amarre de amor?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Los resultados de los amarres de amor pueden comenzar a manifestarse entre 7 y 21 días, dependiendo de la situación particular de cada persona y la fuerza del trabajo espiritual realizado."
                }
              },
              {
                "@type": "Question",
                "name": "¿Los amarres de amor son seguros?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Sí, los amarres de amor realizados con magia blanca por el Maestro Abraham Ocampo son completamente seguros y no causan daño a ninguna de las partes involucradas. Se trabaja siempre con energías positivas y respetando el libre albedrío."
                }
              },
              {
                "@type": "Question",
                "name": "¿Cuántos años de experiencia tiene el Maestro Abraham?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "El Maestro Abraham Ocampo cuenta con más de 40 años de experiencia en trabajos espirituales, amarres de amor, limpiezas energéticas y protección espiritual."
                }
              },
              {
                "@type": "Question",
                "name": "¿Desde qué países atiende el Maestro Abraham?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "El Maestro Abraham Ocampo atiende consultas desde Argentina y brinda sus servicios a clientes de toda América Latina, España y Estados Unidos a través de WhatsApp y consultas online."
                }
              }
            ]
          }
        `}
      </script>
    </Helmet>
  )
}

export default SEOHead

