import Header from "./components/Header";
import HeroSection from "./components/sections/HeroSection";
import FeaturesSection from "./components/sections/FeaturesSection";
import SecuritySection from "./components/sections/SecuritySection";
import AboutSection from "./components/sections/AboutSection";
import TestimonialsSection from "./components/sections/TestimonialsSection";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Header/Navbar fixo */}
      <Header />

      {/* Seção Hero */}
      <HeroSection />

      {/* Seção de Soluções/Features */}
      <FeaturesSection />

      {/* Seção de Segurança */}
      <SecuritySection />

      {/* Seção Sobre Nós */}
      <AboutSection />

      {/* Seção de Depoimentos */}
      <TestimonialsSection />

      {/* Footer */}
      <Footer />

      {/* JSON-LD para SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "FinancialService",
                "@id": "https://confiapay.com.br/#organization",
                "name": "ConfiaPay",
                "alternateName": "ConfiaPay Instituição de Pagamento",
                "url": "https://confiapay.com.br",
                "logo": "https://confiapay.com.br/logo_confiapay.svg",
                "description": "Fintech brasileira especializada em gestão de cartões corporativos, controle de despesas e soluções de pagamento para empresas.",
                "serviceType": [
                  "Gestão de Cartões Corporativos",
                  "Controle de Despesas Empresariais",
                  "Máquina de Pagamentos",
                  "Pix Empresarial",
                  "Dashboard Financeiro",
                  "Maquininha Personalizada",
                  "Soluções de Pagamento Corporativo"
                ],
                "areaServed": {
                  "@type": "Country",
                  "name": "Brasil"
                },
                "address": {
                  "@type": "PostalAddress",
                  "streetAddress": "Rua das Finanças, 123",
                  "addressLocality": "São Paulo",
                  "addressRegion": "SP",
                  "postalCode": "01234-567",
                  "addressCountry": "BR"
                },
                "contactPoint": {
                  "@type": "ContactPoint",
                  "telephone": "+55-11-0800-123-4567",
                  "contactType": "customer support",
                  "email": "contato@confiapay.com.br",
                  "availableLanguage": "Portuguese"
                },
                "sameAs": [
                  "https://www.instagram.com/confiapay",
                  "https://www.twitter.com/confiapay",
                  "https://www.linkedin.com/company/confiapay",
                  "https://www.youtube.com/confiapay",
                  "https://www.facebook.com/confiapay"
                ],
                "hasOfferCatalog": {
                  "@type": "OfferCatalog",
                  "name": "Soluções ConfiaPay",
                  "itemListElement": [
                    {
                      "@type": "Offer",
                      "itemOffered": {
                        "@type": "Service",
                        "name": "Gestão de Cartões Corporativos",
                        "description": "Sistema completo de gestão de cartões corporativos com controle de despesas em tempo real"
                      }
                    },
                    {
                      "@type": "Offer",
                      "itemOffered": {
                        "@type": "Service",
                        "name": "Maquininha Personalizada",
                        "description": "Maquininha de cartão personalizada com a marca da sua empresa"
                      }
                    },
                    {
                      "@type": "Offer",
                      "itemOffered": {
                        "@type": "Service",
                        "name": "Pix Empresarial",
                        "description": "Solução completa de Pix para empresas com QR Code e cobrança instantânea"
                      }
                    }
                  ]
                }
              },
              {
                "@type": "Organization",
                "@id": "https://confiapay.com.br/#organization",
                "name": "ConfiaPay",
                "foundingDate": "2020",
                "numberOfEmployees": "500+",
                "industry": "Financial Technology",
                "keywords": "fintech, gestão cartões corporativos, controle despesas, pagamentos empresariais, maquininha, pix",
                "aggregateRating": {
                  "@type": "AggregateRating",
                  "ratingValue": "4.8",
                  "reviewCount": "50000",
                  "bestRating": "5",
                  "worstRating": "1"
                },
                "award": [
                  "Melhor Fintech de Pagamentos 2023",
                  "Top 100 Fintechs Brasileiras"
                ]
              },
              {
                "@type": "WebSite",
                "@id": "https://confiapay.com.br/#website",
                "url": "https://confiapay.com.br",
                "name": "ConfiaPay - Fintech de Gestão de Cartões e Pagamentos Corporativos",
                "description": "Fintech especializada em gestão de cartões corporativos e controle de despesas empresariais.",
                "publisher": {
                  "@id": "https://confiapay.com.br/#organization"
                },
                "potentialAction": [
                  {
                    "@type": "SearchAction",
                    "target": {
                      "@type": "EntryPoint",
                      "urlTemplate": "https://confiapay.com.br/search?q={search_term_string}"
                    },
                    "query-input": "required name=search_term_string"
                  }
                ]
              },
              {
                "@type": "BreadcrumbList",
                "itemListElement": [
                  {
                    "@type": "ListItem",
                    "position": 1,
                    "name": "Home",
                    "item": "https://confiapay.com.br"
                  }
                ]
              }
            ]
          })
        }}
      />
    </main>
  );
}
