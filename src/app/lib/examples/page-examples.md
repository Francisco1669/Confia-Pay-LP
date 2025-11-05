# Exemplos de Implementação de SEO para Páginas ConfiaPay

## Exemplo 1: Página Sobre (src/app/sobre/page.tsx)

```tsx
import { Metadata } from "next";
import { generatePageMetadata, pageMetadata } from "../lib/seo";
import { StructuredData, generateBreadcrumb } from "../components/SEOHead";

// Metadados da página
export const metadata: Metadata = generatePageMetadata(pageMetadata.sobre);

export default function SobrePage() {
  const breadcrumbData = generateBreadcrumb([
    { name: "Home", url: "/" },
    { name: "Sobre", url: "/sobre" },
  ]);

  const organizationData = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    mainEntity: {
      "@type": "FinancialService",
      name: "ConfiaPay",
      description:
        "Fintech brasileira especializada em gestão de cartões corporativos...",
    },
  };

  return (
    <>
      <main>
        <h1>Sobre a ConfiaPay</h1>
        {/* Conteúdo da página */}
      </main>

      <StructuredData data={breadcrumbData} />
      <StructuredData data={organizationData} />
    </>
  );
}
```

## Exemplo 2: Página de Produto (src/app/gestao-cartoes/page.tsx)

```tsx
import { Metadata } from "next";
import { generatePageMetadata, pageMetadata } from "../lib/seo";
import {
  ProductStructuredData,
  generateBreadcrumb,
} from "../components/SEOHead";

export const metadata: Metadata = generatePageMetadata(
  pageMetadata.gestaoCartoes
);

export default function GestaoCartoesPage() {
  return (
    <>
      <main>
        <h1>Gestão de Cartões Corporativos</h1>
        {/* Conteúdo da página */}
      </main>

      <ProductStructuredData
        name="Gestão de Cartões Corporativos ConfiaPay"
        description="Sistema completo de gestão de cartões corporativos com controle de despesas em tempo real"
        url="/gestao-cartoes"
        image="/images/gestao-cartoes.jpg"
      />
    </>
  );
}
```

## Exemplo 3: Página de Blog (src/app/blog/[slug]/page.tsx)

```tsx
import { Metadata } from "next";
import { generatePageMetadata } from "../../lib/seo";
import { ArticleStructuredData } from "../../components/SEOHead";

interface BlogPostPageProps {
  params: { slug: string };
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  // Buscar dados do post do blog
  const post = await getBlogPost(params.slug);

  return generatePageMetadata({
    title: post.title,
    description: post.excerpt,
    keywords: post.tags,
    canonicalUrl: `/blog/${params.slug}`,
    ogImage: post.image,
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const post = await getBlogPost(params.slug);

  return (
    <>
      <article>
        <h1>{post.title}</h1>
        {/* Conteúdo do artigo */}
      </article>

      <ArticleStructuredData
        title={post.title}
        description={post.excerpt}
        url={`/blog/${params.slug}`}
        datePublished={post.publishedAt}
        dateModified={post.updatedAt}
        image={post.image}
      />
    </>
  );
}
```

## Exemplo 4: Página com FAQ (src/app/suporte/page.tsx)

```tsx
import { Metadata } from "next";
import { generatePageMetadata, pageMetadata } from "../lib/seo";
import { FAQStructuredData } from "../components/SEOHead";

export const metadata: Metadata = generatePageMetadata(pageMetadata.suporte);

export default function SuportePage() {
  const faqs = [
    {
      question: "Como funciona a gestão de cartões corporativos?",
      answer:
        "Nossa plataforma oferece controle total sobre os cartões corporativos...",
    },
    {
      question: "Quais são as taxas da ConfiaPay?",
      answer: "Oferecemos as menores taxas do mercado...",
    },
  ];

  return (
    <>
      <main>
        <h1>Suporte ConfiaPay</h1>

        <section>
          <h2>Perguntas Frequentes</h2>
          {faqs.map((faq, index) => (
            <div key={index}>
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </div>
          ))}
        </section>
      </main>

      <FAQStructuredData faqs={faqs} />
    </>
  );
}
```

## Exemplo 5: Metadados Dinâmicos para Categoria de Produtos

```tsx
// src/app/produtos/[categoria]/page.tsx
import { Metadata } from "next";
import { generatePageMetadata } from "../../lib/seo";

interface ProdutosCategoriaProps {
  params: { categoria: string };
}

const categoriaMetadata = {
  "cartoes-corporativos": {
    title: "Cartões Corporativos ConfiaPay - Gestão Empresarial",
    description:
      "Cartões corporativos com controle total de despesas, aprovações automáticas e relatórios detalhados para sua empresa.",
    keywords: [
      "cartões corporativos",
      "cartão empresarial",
      "gestão despesas corporativas",
    ],
  },
  maquininhas: {
    title: "Maquininhas ConfiaPay - Personalizadas para seu Negócio",
    description:
      "Maquininhas de cartão personalizadas com sua marca. Aceite todos os cartões com as menores taxas.",
    keywords: ["maquininha personalizada", "máquina cartão", "aceitar cartões"],
  },
};

export async function generateMetadata({
  params,
}: ProdutosCategoriaProps): Promise<Metadata> {
  const categoria = params.categoria;
  const metaConfig =
    categoriaMetadata[categoria as keyof typeof categoriaMetadata];

  if (!metaConfig) {
    return generatePageMetadata({
      title: "Produtos ConfiaPay",
      description:
        "Conheça todos os produtos e soluções ConfiaPay para sua empresa.",
      canonicalUrl: `/produtos/${categoria}`,
    });
  }

  return generatePageMetadata({
    ...metaConfig,
    canonicalUrl: `/produtos/${categoria}`,
  });
}
```

## Boas Práticas de Implementação

### 1. Sempre definir metadados únicos

```tsx
// ❌ Evitar títulos genéricos
title: "ConfiaPay - Página";

// ✅ Títulos específicos e descritivos
title: "Gestão de Cartões Corporativos - ConfiaPay";
```

### 2. Descriptions otimizadas

```tsx
// ❌ Muito genérica
description: "ConfiaPay oferece soluções";

// ✅ Específica com palavras-chave
description: "Sistema completo de gestão de cartões corporativos com controle de despesas em tempo real, aprovações automáticas e relatórios detalhados.";
```

### 3. Structured Data consistente

- Sempre incluir breadcrumbs
- Usar Organization schema na home
- Produtos devem ter Product schema
- Artigos devem ter Article schema
- FAQ pages devem ter FAQPage schema

### 4. Canonical URLs

- Sempre definir canonical para evitar conteúdo duplicado
- URLs devem seguir padrão consistente
- Usar URLs absolutas no structured data

### 5. Keywords estratégicas

- Combinar palavras-chave da marca com termos do setor
- Incluir variações e sinônimos
- Focar em long-tail keywords para nicho fintech
