import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "CEBOLITOS MATEMÁTICO IA – Aprenda Logaritmos",
  description:
    "Plataforma educacional completa para aprender Logaritmos no 2º ano do Ensino Médio. Módulos, exercícios interativos, simulados e Central de Dúvidas.",
  keywords: "logaritmos, matemática, ensino médio, ENEM, vestibular, exercícios",
  openGraph: {
    title: "CEBOLITOS MATEMÁTICO IA",
    description: "Domine os Logaritmos de forma simples e prática.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
