import type { FC } from "react";
import type { EMQSummary } from "../../types/metrics";

interface EMQCardProps {
  summary: EMQSummary;
}

export const EMQCard: FC<EMQCardProps> = ({ summary }) => {
  const { currentEMQ, previousEMQ, lift, status, lastUpdated } = summary;

  const isPositive = lift >= 0;
  const trendIcon = isPositive ? "▲" : "▼";
  const trendColor = isPositive ? "text-emerald-400" : "text-red-400";

  const statusColor =
    status === "Healthy"
      ? "bg-emerald-500/10 text-emerald-300"
      : status === "Warning"
      ? "bg-amber-500/10 text-amber-300"
      : "bg-red-500/10 text-red-300";

  return (
    <section
      aria-label="Event Match Quality summary"
      className="rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 border border-slate-800/80 px-5 py-4 shadow-2xl shadow-slate-900/60 md:px-6 md:py-5"
    >
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-slate-400">
            EMQ (Event Match Quality)
          </p>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-4xl font-semibold md:text-5xl">{currentEMQ}</span>
            <span className="text-xs text-slate-400 md:text-sm">
              vs {previousEMQ} previous period
            </span>
          </div>

          <div className="mt-3 flex items-center gap-2 text-xs md:text-sm">
            <span className={`inline-flex items-center gap-1 font-medium ${trendColor}`}>
              <span aria-hidden>{trendIcon}</span>
              <span>{Math.abs(lift)} pts</span>
            </span>
            <span className="text-slate-400">
              Match quality {isPositive ? "improved" : "declined"} after enabling CAPI +
              identity stitching.
            </span>
          </div>
        </div>

        <div className="flex flex-col items-start gap-2 text-xs md:items-end md:text-sm">
          <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 ${statusColor}`}>
            <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden />
            <span className="font-medium">Status: {status}</span>
          </span>
          <span className="text-slate-400">
            Last updated:{" "}
            {new Date(lastUpdated).toLocaleString(undefined, {
              dateStyle: "medium",
              timeStyle: "short",
            })}
          </span>
        </div>
      </div>
    </section>
  );
};
