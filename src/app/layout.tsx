import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { SessionProvider } from "@/components/providers/session-provider";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "Prode App - Predicciones Deportivas",
  description: "Compite con tus amigos prediciendo resultados deportivos",
  keywords: ["prode", "deportes", "predicciones", "fútbol", "competencia"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={cn(
        inter.variable,
        jetbrainsMono.variable,
        "font-sans antialiased"
      )}>
        <SessionProvider>
          {children}
        </SessionProvider>
      </body>
    </html>
  );
}
