import type { Metadata } from "next";
import "@fontsource/playfair-display/400-italic.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Versá Comunicações — Estratégia, Conteúdo e Tecnologia",
  description: "Estúdio de comunicação, direção criativa e tecnologia para marcas que buscam presença e resultados reais.",
  keywords: ["agência de comunicação", "marketing digital", "produção audiovisual", "direção criativa", "gestão de redes sociais", "desenvolvimento de sites"],
  openGraph: {
    title: "Versá Comunicações",
    description: "Estratégia, conteúdo e tecnologia para marcas que buscam presença e resultados reais.",
    type: "website",
    locale: "pt_BR",
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
