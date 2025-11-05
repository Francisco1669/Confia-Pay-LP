import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ConfiaPay - Fintech de Gestão de Cartões Corporativos",
    short_name: "ConfiaPay",
    description:
      "Fintech especializada em gestão de cartões corporativos, controle de despesas e soluções de pagamento para empresas.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#00A987", // Verde da ConfiaPay
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
      {
        src: "/logo_confiapay.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/icons/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
    categories: ["finance", "business", "productivity"],
    lang: "pt-BR",
    orientation: "portrait-primary",
    scope: "/",
  };
}
