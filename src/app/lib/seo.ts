import { Metadata } from "next";

// Configurações base de SEO
const siteConfig = {
  name: "ConfiaPay",
  description:
    "ConfiaPay: fintech especializada em gestão de cartões corporativos, controle de despesas e soluções de pagamento para empresas.",
  url: "https://confiapay.com.br",
  ogImage: "/logo_confiapay.svg",
  twitterHandle: "@confiapay",
};

// Palavras-chave base para fintech
const baseKeywords = [
  "fintech",
  "gestão de cartões",
  "cartões corporativos",
  "controle de despesas",
  "pagamentos empresariais",
  "confiapay",
  "soluções financeiras",
  "dashboard financeiro",
  "gestão financeira empresarial",
];

// Interface para configuração de página
export interface PageSEOConfig {
  title: string;
  description: string;
  keywords?: string[];
  ogImage?: string;
  canonicalUrl?: string;
  noIndex?: boolean;
  structuredData?: object;
}

// Função para gerar metadados de página
export function generatePageMetadata(config: PageSEOConfig): Metadata {
  const {
    title,
    description,
    keywords = [],
    ogImage = siteConfig.ogImage,
    canonicalUrl,
    noIndex = false,
    structuredData,
  } = config;

  const fullTitle = title.includes(siteConfig.name)
    ? title
    : `${title} | ${siteConfig.name}`;

  const allKeywords = [...baseKeywords, ...keywords].join(", ");

  const metadata: Metadata = {
    title: fullTitle,
    description,
    keywords: allKeywords,
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    publisher: siteConfig.name,
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        "pt-BR": canonicalUrl || "/",
      },
    },
    openGraph: {
      title: fullTitle,
      description,
      type: "website",
      locale: "pt_BR",
      url: canonicalUrl ? `${siteConfig.url}${canonicalUrl}` : siteConfig.url,
      siteName: siteConfig.name,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
      creator: siteConfig.twitterHandle,
      site: siteConfig.twitterHandle,
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };

  return metadata;
}

// Metadados pré-configurados para páginas específicas
export const pageMetadata = {
  home: {
    title: "ConfiaPay | Fintech de Gestão de Cartões e Pagamentos Corporativos",
    description:
      "ConfiaPay: fintech especializada em gestão de cartões corporativos, controle de despesas e soluções de pagamento para empresas. Pix instantâneo, boleto e maquininha personalizada.",
    keywords: [
      "máquina de pagamentos",
      "pix empresarial",
      "Stone concorrente",
      "maquininha",
      "boleto bancário",
    ],
    canonicalUrl: "/",
  },

  sobre: {
    title: "Sobre a ConfiaPay - Nossa História e Missão",
    description:
      "Conheça a história da ConfiaPay, fintech brasileira especializada em soluções de pagamento corporativo e gestão de cartões para empresas de todos os tamanhos.",
    keywords: [
      "sobre confiapay",
      "história fintech",
      "missão empresa",
      "valores corporativos",
    ],
    canonicalUrl: "/sobre",
  },

  produtos: {
    title: "Produtos ConfiaPay - Soluções Completas de Pagamento",
    description:
      "Descubra todos os produtos ConfiaPay: gestão de cartões corporativos, maquininha personalizada, Pix empresarial, dashboard financeiro e muito mais.",
    keywords: [
      "produtos fintech",
      "soluções pagamento",
      "gestão cartões",
      "maquininha personalizada",
    ],
    canonicalUrl: "/produtos",
  },

  gestaoCartoes: {
    title: "Gestão de Cartões Corporativos - ConfiaPay",
    description:
      "Sistema completo de gestão de cartões corporativos com controle de despesas em tempo real, aprovações automáticas e relatórios detalhados.",
    keywords: [
      "gestão cartões corporativos",
      "controle despesas corporativas",
      "cartão empresarial",
    ],
    canonicalUrl: "/gestao-cartoes",
  },

  controleDespesas: {
    title: "Controle de Despesas Corporativas - ConfiaPay",
    description:
      "Tenha controle total das despesas da sua empresa com nossa plataforma de gestão financeira. Relatórios, aprovações e monitoramento em tempo real.",
    keywords: [
      "controle despesas",
      "gestão financeira corporativa",
      "despesas empresariais",
    ],
    canonicalUrl: "/controle-despesas",
  },

  maquininha: {
    title: "Maquininha Personalizada - ConfiaPay",
    description:
      "Maquininha de cartão personalizada com a marca da sua empresa. Aceite todos os cartões com as menores taxas do mercado.",
    keywords: [
      "maquininha personalizada",
      "máquina cartão",
      "taxas baixas",
      "aceitar cartões",
    ],
    canonicalUrl: "/maquininha",
  },

  pixEmpresarial: {
    title: "Pix Empresarial - ConfiaPay",
    description:
      "Solução completa de Pix para empresas. QR Code, cobrança instantânea, integração com ERP e dashboard de controle.",
    keywords: [
      "pix empresarial",
      "qr code pix",
      "cobrança pix",
      "pix corporativo",
    ],
    canonicalUrl: "/pix-empresarial",
  },

  dashboard: {
    title: "Dashboard Financeiro Empresarial - ConfiaPay",
    description:
      "Dashboard completo para gestão financeira com relatórios em tempo real, indicadores de performance e controle de recebíveis.",
    keywords: [
      "dashboard financeiro",
      "relatórios financeiros",
      "indicadores performance",
      "gestão recebíveis",
    ],
    canonicalUrl: "/dashboard",
  },

  seguranca: {
    title: "Segurança e Conformidade - ConfiaPay",
    description:
      "Máxima segurança em transações financeiras com certificações PCI DSS, criptografia avançada e monitoramento 24/7.",
    keywords: [
      "segurança fintech",
      "PCI DSS",
      "criptografia",
      "transações seguras",
    ],
    canonicalUrl: "/seguranca",
  },

  precos: {
    title: "Preços e Planos - ConfiaPay",
    description:
      "Conheça nossos planos e preços competitivos. Soluções de pagamento para empresas de todos os tamanhos com transparência total.",
    keywords: [
      "preços confiapay",
      "planos fintech",
      "taxas competitivas",
      "custos transparentes",
    ],
    canonicalUrl: "/precos",
  },

  blog: {
    title: "Blog ConfiaPay - Conteúdo sobre Fintech e Gestão Financeira",
    description:
      "Artigos sobre gestão financeira empresarial, tendências fintech, dicas de controle de despesas e novidades do mercado de pagamentos.",
    keywords: [
      "blog fintech",
      "gestão financeira",
      "tendências pagamentos",
      "dicas empresariais",
    ],
    canonicalUrl: "/blog",
  },

  contato: {
    title: "Contato - ConfiaPay",
    description:
      "Entre em contato com a ConfiaPay. Fale com nossos especialistas em soluções de pagamento e gestão financeira empresarial.",
    keywords: [
      "contato confiapay",
      "suporte fintech",
      "atendimento empresarial",
    ],
    canonicalUrl: "/contato",
  },

  suporte: {
    title: "Suporte e Ajuda - ConfiaPay",
    description:
      "Central de ajuda ConfiaPay com tutoriais, FAQ e suporte técnico especializado para todas as nossas soluções.",
    keywords: ["suporte confiapay", "ajuda fintech", "FAQ", "tutoriais"],
    canonicalUrl: "/suporte",
  },
};

// Schema.org estruturados para diferentes tipos de página
export const structuredData = {
  organization: {
    "@context": "https://schema.org",
    "@type": "FinancialService",
    "@id": "https://confiapay.com.br/#organization",
    name: "ConfiaPay",
    alternateName: "ConfiaPay Instituição de Pagamento",
    url: "https://confiapay.com.br",
    logo: "https://confiapay.com.br/logo_confiapay.svg",
    description:
      "Fintech brasileira especializada em gestão de cartões corporativos, controle de despesas e soluções de pagamento para empresas.",
    serviceType: [
      "Gestão de Cartões Corporativos",
      "Controle de Despesas Empresariais",
      "Máquina de Pagamentos",
      "Pix Empresarial",
      "Dashboard Financeiro",
      "Maquininha Personalizada",
    ],
    areaServed: {
      "@type": "Country",
      name: "Brasil",
    },
    foundingDate: "2020",
    numberOfEmployees: "500+",
    industry: "Financial Technology",
    keywords:
      "fintech, gestão cartões corporativos, controle despesas, pagamentos empresariais",
    sameAs: [
      "https://www.instagram.com/confiapay",
      "https://www.twitter.com/confiapay",
      "https://www.linkedin.com/company/confiapay",
      "https://www.youtube.com/confiapay",
      "https://www.facebook.com/confiapay",
    ],
  },

  product: (productName: string, description: string, url: string) => ({
    "@context": "https://schema.org",
    "@type": "Product",
    name: productName,
    description,
    brand: {
      "@type": "Brand",
      name: "ConfiaPay",
    },
    manufacturer: {
      "@type": "Organization",
      name: "ConfiaPay",
    },
    url,
    category: "Financial Services",
    additionalType: "https://schema.org/FinancialProduct",
  }),

  faqPage: (faqs: Array<{ question: string; answer: string }>) => ({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  }),

  breadcrumb: (items: Array<{ name: string; url: string }>) => ({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `https://confiapay.com.br${item.url}`,
    })),
  }),
};
