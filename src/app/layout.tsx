import type { Metadata, Viewport } from "next";
import { montserrat, nunitoSans } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
    title: "ConfiaPay | Fintech de Gestão de Cartões e Pagamentos Corporativos",
    description: "ConfiaPay: fintech especializada em gestão de cartões corporativos, controle de despesas e soluções de pagamento para empresas. Pix instantâneo, boleto e maquininha personalizada.",
    keywords: [
        "fintech", "gestão de cartões", "cartões corporativos", "controle de despesas",
        "pagamentos empresariais", "máquina de pagamentos", "pix empresarial",
        "soluções financeiras", "dashboard financeiro", "confiapay", "Stone concorrente",
        "maquininha", "boleto bancário", "QR code pix", "vendas pelo celular",
        "recebíveis", "antecipação", "gestão financeira empresarial"
    ].join(", "),
    authors: [{ name: "ConfiaPay", url: "https://confiapay.com.br" }],
    publisher: "ConfiaPay",
    creator: "ConfiaPay",
    metadataBase: new URL("https://confiapay.com.br"),
    alternates: {
        canonical: "/",
        languages: {
            "pt-BR": "/",
        },
    },
    openGraph: {
        title: "ConfiaPay | Fintech de Gestão de Cartões e Pagamentos Corporativos",
        description: "Fintech especializada em gestão de cartões corporativos e controle de despesas. Pix instantâneo, boleto bancário e maquininha personalizada para empresas.",
        type: "website",
        locale: "pt_BR",
        url: "https://confiapay.com.br",
        siteName: "ConfiaPay",
        images: [
            {
                url: "/logo_confiapay.svg",
                width: 1200,
                height: 630,
                alt: "ConfiaPay - Fintech de Gestão de Cartões Corporativos",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "ConfiaPay | Fintech de Gestão de Cartões e Pagamentos Corporativos",
        description: "Fintech especializada em gestão de cartões corporativos e controle de despesas empresariais.",
        images: ["/logo_confiapay.svg"],
        creator: "@confiapay",
        site: "@confiapay",
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
    verification: {
        google: "google162c19844021dab6",
        // Adicione outros códigos de verificação conforme necessário
    },
};

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="pt-BR" className={`${montserrat.variable} ${nunitoSans.variable}`}>
            <body className="font-nunito text-gray-dark antialiased">
                {children}
            </body>
        </html>
    );
} 