import "./globals.css";
import { Gabarito, Figtree } from "next/font/google";
import SiteHeader from "../components/SiteHeader";

const disp = Gabarito({ subsets: ["latin"], weight: ["600", "700", "800"], variable: "--font-disp" });
const body = Figtree({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-body" });

export const metadata = {
  title: "Vamo pra Praia",
  description: "BI da viagem à praia, no Guarujá",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${disp.variable} ${body.variable}`}>
      <body className="relative font-body text-base leading-normal">
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
