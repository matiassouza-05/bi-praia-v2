import "./globals.css";
import SiteHeader from "../components/SiteHeader";

export const metadata = {
  title: "Vamo pra Praia",
  description: "BI da viagem à praia — Guarujá",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700&family=Figtree:wght@400;500;600;700&display=swap" />
      </head>
      <body className="font-body">
        <SiteHeader />
        <main className="max-w-5xl mx-auto px-4 py-6">{children}</main>
      </body>
    </html>
  );
}
