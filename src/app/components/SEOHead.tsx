import { Metadata } from 'next'
import { generatePageMetadata, PageSEOConfig } from '../lib/seo'

interface SEOHeadProps {
    config: PageSEOConfig
    children?: React.ReactNode
}

// Componente para adicionar structured data nas páginas
export function StructuredData({ data }: { data: object }) {
    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
                __html: JSON.stringify(data)
            }}
        />
    )
}

// Função helper para gerar metadados facilmente
export function createPageMetadata(config: PageSEOConfig): Metadata {
    return generatePageMetadata(config)
}

// Hook para breadcrumb dinâmico
export function generateBreadcrumb(items: Array<{ name: string; url: string }>) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: items.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.name,
            item: `https://confiapay.com.br${item.url}`
        }))
    }
}

// Componente para FAQ estruturado
export function FAQStructuredData({
    faqs
}: {
    faqs: Array<{ question: string; answer: string }>
}) {
    const structuredData = {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map(faq => ({
            '@type': 'Question',
            name: faq.question,
            acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer
            }
        }))
    }

    return <StructuredData data={structuredData} />
}

// Componente para produto estruturado
export function ProductStructuredData({
    name,
    description,
    url,
    image,
    brand = 'ConfiaPay',
    price,
    priceCurrency = 'BRL'
}: {
    name: string
    description: string
    url: string
    image?: string
    brand?: string
    price?: number
    priceCurrency?: string
}) {
    const structuredData = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name,
        description,
        brand: {
            '@type': 'Brand',
            name: brand
        },
        manufacturer: {
            '@type': 'Organization',
            name: brand
        },
        url: `https://confiapay.com.br${url}`,
        category: 'Financial Services',
        additionalType: 'https://schema.org/FinancialProduct',
        ...(image && {
            image: image.startsWith('http') ? image : `https://confiapay.com.br${image}`
        }),
        ...(price && {
            offers: {
                '@type': 'Offer',
                price: price.toString(),
                priceCurrency,
                availability: 'https://schema.org/InStock'
            }
        })
    }

    return <StructuredData data={structuredData} />
}

// Componente para artigo de blog
export function ArticleStructuredData({
    title,
    description,
    url,
    datePublished,
    dateModified,
    author = 'ConfiaPay',
    image
}: {
    title: string
    description: string
    url: string
    datePublished: string
    dateModified?: string
    author?: string
    image?: string
}) {
    const structuredData = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: title,
        description,
        url: `https://confiapay.com.br${url}`,
        datePublished,
        dateModified: dateModified || datePublished,
        author: {
            '@type': 'Organization',
            name: author,
            url: 'https://confiapay.com.br'
        },
        publisher: {
            '@type': 'Organization',
            name: 'ConfiaPay',
            logo: {
                '@type': 'ImageObject',
                url: 'https://confiapay.com.br/logo_confiapay.svg'
            }
        },
        mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': `https://confiapay.com.br${url}`
        },
        ...(image && {
            image: {
                '@type': 'ImageObject',
                url: image.startsWith('http') ? image : `https://confiapay.com.br${image}`,
                width: 1200,
                height: 630
            }
        })
    }

    return <StructuredData data={structuredData} />
}
