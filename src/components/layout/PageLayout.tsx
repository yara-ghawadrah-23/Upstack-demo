import type { FC, ReactNode } from "react";

interface PageLayoutProps {
  title: string;
  subtitle?: string;
  children: ReactNode;
}

export const PageLayout: FC<PageLayoutProps> = ({ title, subtitle, children }) => {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 px-4 py-8 md:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-6">
        <header className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
          <div>
            <h1 className="text-2xl font-semibold md:text-3xl">{title}</h1>
            {subtitle && (
              <p className="mt-1 text-sm text-slate-400 md:text-base">{subtitle}</p>
            )}
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/60 px-3 py-1 text-xs text-slate-300 md:text-sm">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-400" />
            Last 30 days
          </div>
        </header>

        {children}
      </div>
    </div>
  );
};
