import type { Metadata } from "next";
import { Fredoka, Nunito } from "next/font/google";
import { SettingsProvider } from "@/components/SettingsProvider";
import { ThemeProvider } from "@/components/ThemeProvider";
import { getSettings } from "@/lib/settings";
import { site } from "@/lib/site";
import "./globals.css";

const nunito = Nunito({ variable: "--font-nunito", subsets: ["latin", "latin-ext"] });
const fredoka = Fredoka({ variable: "--font-fredoka", subsets: ["latin", "latin-ext"] });

export async function generateMetadata(): Promise<Metadata> {
  const { name, logoUrl } = await getSettings();
  return {
    title: { default: `${site.examName} | ${name}`, template: `%s | ${name}` },
    description: site.tagline,
    icons: logoUrl ? { icon: logoUrl } : undefined,
  };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const settings = await getSettings();
  return (
    <html lang="tr" suppressHydrationWarning className={`${nunito.variable} ${fredoka.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <SettingsProvider value={settings}>
          <ThemeProvider>{children}</ThemeProvider>
        </SettingsProvider>
      </body>
    </html>
  );
}
