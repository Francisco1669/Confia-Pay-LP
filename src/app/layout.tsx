import type { Metadata, Viewport } from "next";
import { montserrat, nunitoSans } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
    title: "ConfiaPay | Sua Máquina de Pagamentos Inteligente",
    description: "Aceite pagamentos com a ConfiaPay. Pix instantâneo, boleto bancário e maquininha personalizada para seu negócio. Onde a segurança se encontra com a inovação.",
    keywords: "máquina de pagamentos, pix, boleto, dashboard, maquininha personalizada, vendas pelo celular, qr code, fintech",
    authors: [{ name: "ConfiaPay" }],
    openGraph: {
        title: "ConfiaPay | Sua Máquina de Pagamentos Inteligente",
        description: "Aceite pagamentos com a ConfiaPay. Pix instantâneo, boleto bancário e maquininha personalizada para seu negócio.",
        type: "website",
        locale: "pt_BR",
    },
    robots: {
        index: true,
        follow: true,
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