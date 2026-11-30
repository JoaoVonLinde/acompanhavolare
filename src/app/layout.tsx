import type { Metadata } from "next";
import localFont from "next/font/local";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const fraunces = localFont({
  src: "./fonts/fraunces.ttf",
  variable: "--font-fraunces",
  weight: "100 900",
  display: "swap",
});
const jakarta = localFont({
  src: "./fonts/plus-jakarta-sans.ttf",
  variable: "--font-jakarta",
  weight: "200 800",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Diário Terapêutico Digital | Instituto Volare",
    template: "%s | Instituto Volare",
  },
  description:
    "Protótipo do Diário Terapêutico Digital para acompanhamento fisioterapêutico infantil.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${fraunces.variable} ${jakarta.variable} antialiased`}
    >
      <body>
        <a
          href="#conteudo"
          className="sr-only z-50 rounded-lg bg-surface p-3 focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Pular para o conteúdo
        </a>
        <TooltipProvider>{children}</TooltipProvider>
        <Toaster position="bottom-right" closeButton />
      </body>
    </html>
  );
}
