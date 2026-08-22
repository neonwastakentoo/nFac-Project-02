"use client";

import { useState, type FormEvent } from "react";

type ChatMessage = {
  role: "user" | "assistant" | "error";
  text: string;
};

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async (e?: FormEvent) => {
    e?.preventDefault();
    const text = input.trim();
    if (!text || isLoading) return;

    setMessages((prev) => [...prev, { role: "user", text }]);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text }),
      });
      const data = await res.json();

      if (!res.ok || data.error) {
        setMessages((prev) => [...prev, { role: "error", text: data.error ?? "Что-то пошло не так" }]);
      } else {
        setMessages((prev) => [...prev, { role: "assistant", text: data.reply ?? "" }]);
      }
    } catch {
      setMessages((prev) => [...prev, { role: "error", text: "Не удалось связаться с сервером" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {isOpen && (
        <div className="flex h-96 w-80 flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-200 bg-brand-600 px-4 py-3 text-white">
            <span className="text-sm font-semibold">AI-помощник JobNest</span>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white"
              aria-label="Закрыть чат"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-2 overflow-y-auto px-4 py-3">
            {messages.length === 0 && (
              <p className="text-sm text-slate-400">
                Спросите про вакансии, например: «Есть middle вакансии в Алматы?»
              </p>
            )}
            {messages.map((m, i) => (
              <div
                key={i}
                className={
                  m.role === "user"
                    ? "ml-auto max-w-[85%] rounded-lg bg-brand-600 px-3 py-2 text-sm text-white"
                    : m.role === "error"
                      ? "max-w-[85%] rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700"
                      : "max-w-[85%] rounded-lg bg-slate-100 px-3 py-2 text-sm text-slate-800"
                }
              >
                {m.text}
              </div>
            ))}
            {isLoading && <div className="text-xs text-slate-400">Печатает...</div>}
          </div>

          <form className="flex gap-2 border-t border-slate-200 p-3" onSubmit={sendMessage}>
            <input
              className="input text-base"
              placeholder="Ваш вопрос..."
              name="chat-message"
              autoComplete="off"
              autoCorrect="off"
              enterKeyHint="send"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit" className="btn-primary" disabled={isLoading}>
              →
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full bg-brand-600 px-5 py-3 text-sm font-medium text-white shadow-lg transition hover:bg-brand-700"
      >
        💬 AI-помощник
      </button>
    </div>
  );
}
