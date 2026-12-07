import { Nunito } from "next/font/google";
import "@/styles/globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingButtons from "@/components/layout/FloatingButtons";
import ScrollReveal from "@/components/common/ScrollReveal";

const nunito = Nunito({ subsets: ["latin"], weight: ["400", "600", "700", "800"], display: "swap" });

export const metadata = {
  metadataBase: new URL("https://www.thiruhospital.in"),
  title: "Thiru Neuro & Multi Speciality Hospital, Salem",
  description:
    "Thiru Neuro & Multi Speciality Hospital in Ammapet, Salem. Neurology, neurosurgery, cardiology, nephrology, 24/7 emergency care and cashless insurance treatment.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={nunito.className}>
        <Header />
        <main className="page-main">{children}</main>
        <Footer />
        <FloatingButtons />
        <ScrollReveal />
      </body>
    </html>
  );
}
