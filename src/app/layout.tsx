import type { Metadata } from "next";
import "./globals.css";
import { ChatWidget } from "@/components/ChatWidget";

export const metadata: Metadata = {
  title: "JobNest — Найди свою вакансию",
  description: "JobNest — платформа для поиска IT-вакансий с AI-помощником по подбору.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
            <a href="/" className="flex items-center gap-2 text-lg font-semibold text-brand-700">
              <span className="text-2xl">🪺</span>
              JobNest
            </a>
            <nav className="text-sm text-slate-600">
              <a href="/" className="hover:text-brand-600">
                Вакансии
              </a>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
        <ChatWidget />
      </body>
    </html>
  );
}
