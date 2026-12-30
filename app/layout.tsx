import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import imagens from "../data/imagens.json";
import { Pixel } from "../components/Pixel.tsx";
import "./globals.css";
const poppins = localFont({ src: [
  { path: "../node_modules/@fontsource/poppins/files/poppins-latin-400-normal.woff2", weight: "400" },
  { path: "../node_modules/@fontsource/poppins/files/poppins-latin-600-normal.woff2", weight: "600" },
  { path: "../node_modules/@fontsource/poppins/files/poppins-latin-800-normal.woff2", weight: "800" },
], display: "swap", variable: "--poppins" });
const og = (imagens as Record<string, string>)["compartilhamento"] ?? "/compartilhamento-padrao.png";
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: "Desafio Pernas de Verão: 28 dias, 10 minutos por dia",
  description: "Responda 8 perguntas e monte o seu treino de 28 dias para pernas e glúteos mais fortes, na sala e sem equipamento.",
  openGraph: { type: "website", locale: "pt_BR", images: [{ url: og, width: 1200, height: 630 }] },
};
export const viewport: Viewport = { themeColor: "#F7E9D7" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="pt-BR" className={poppins.variable}><body>{children}<Pixel /></body></html>;
}
