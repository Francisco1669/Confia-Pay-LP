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
                "logo": "https://confiapay.com.br/logo.png",
                "description": "Máquina de pagamentos inteligente e segura. Aceite Pix, boleto e vendas pelo celular com dashboard completo.",
                "serviceType": [
                  "Máquina de Pagamentos",
                  "Pix Instantâneo",
                  "Boleto Bancário",
                  "Dashboard Financeiro",
                  "QR Code Pix",
                  "Vendas pelo Celular"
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
                ]
              },
              {
                "@type": "Organization",
                "@id": "https://confiapay.com.br/#organization",
                "name": "ConfiaPay",
                "foundingDate": "2020",
                "numberOfEmployees": "500+",
                "industry": "Financial Technology",
                "keywords": "máquina de pagamentos, pix, boleto, dashboard, maquininha personalizada, vendas pelo celular, qr code",
                "aggregateRating": {
                  "@type": "AggregateRating",
                  "ratingValue": "4.8",
                  "reviewCount": "50000",
                  "bestRating": "5",
                  "worstRating": "1"
                }
              },
              {
                "@type": "WebSite",
                "@id": "https://confiapay.com.br/#website",
                "url": "https://confiapay.com.br",
                "name": "ConfiaPay - Sua Máquina de Pagamentos Inteligente",
                "description": "Aceite pagamentos com a ConfiaPay. Pix instantâneo, boleto bancário e maquininha personalizada para seu negócio.",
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
              }
            ]
          })
        }}
      />
    </main>
  );
}
