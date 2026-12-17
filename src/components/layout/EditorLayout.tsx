import type { ReactNode } from "react";

interface EditorLayoutProps {
  topBar: ReactNode;
  mediaPool: ReactNode;
  preview: ReactNode;
  inspector: ReactNode;
  timeline: ReactNode;
}

export function EditorLayout({
  topBar,
  mediaPool,
  preview,
  inspector,
  timeline,
}: EditorLayoutProps) {
  return (
    <div className="flex h-screen w-screen flex-col bg-zinc-950 text-zinc-100">
      {topBar}
      <div className="grid min-h-0 flex-1 grid-cols-[280px_1fr_300px] border-b border-zinc-800">
        <aside className="min-h-0 overflow-y-auto border-r border-zinc-800 bg-zinc-900/50">
          {mediaPool}
        </aside>
        <main className="min-h-0 overflow-hidden bg-zinc-950">{preview}</main>
        <aside className="min-h-0 overflow-y-auto border-l border-zinc-800 bg-zinc-900/50">
          {inspector}
        </aside>
      </div>
      <section className="h-64 shrink-0 bg-zinc-900/80">{timeline}</section>
    </div>
  );
}
