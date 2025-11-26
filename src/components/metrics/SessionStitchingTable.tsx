import type { FC } from "react";
import type { SessionRow } from "../../types/metrics";

interface SessionStitchingTableProps {
  rows: SessionRow[];
}

export const SessionStitchingTable: FC<SessionStitchingTableProps> = ({ rows }) => {
  return (
    <section className="flex h-full flex-col rounded-2xl bg-white p-4 text-slate-900 shadow-xl shadow-slate-950/10">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div>
          <h2 className="text-sm font-semibold md:text-base">Session stitching</h2>
          <p className="mt-0.5 text-xs text-slate-500">
            How anonymous sessions are resolved into real shoppers.
          </p>
        </div>
        <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600">
          {rows.length} recent sessions
        </span>
      </div>

      <div className="flex-1 overflow-auto rounded-xl border border-slate-200">
        <table className="min-w-full border-collapse text-xs md:text-sm">
          <thead className="bg-slate-50 text-left text-[0.7rem] uppercase tracking-wide text-slate-500 md:text-xs">
            <tr>
              <th className="px-3 py-2">Session</th>
              <th className="px-3 py-2">Device</th>
              <th className="px-3 py-2">Geo</th>
              <th className="px-3 py-2">Resolved to</th>
              <th className="px-3 py-2 text-right">Confidence</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const confidenceColor =
                row.confidence >= 90
                  ? "text-emerald-600"
                  : row.confidence >= 80
                  ? "text-amber-600"
                  : "text-slate-700";

              return (
                <tr
                  key={row.sessionId}
                  className="border-t border-slate-100 bg-white hover:bg-slate-50"
                >
                  <td className="px-3 py-2 font-mono text-[0.7rem] text-slate-700 md:text-xs">
                    {row.sessionId}
                  </td>
                  <td className="px-3 py-2">{row.device}</td>
                  <td className="px-3 py-2">{row.geo}</td>
                  <td className="px-3 py-2">{row.resolvedTo}</td>
                  <td className="px-3 py-2 text-right">
                    <span className={`font-semibold ${confidenceColor}`}>
                      {row.confidence}%
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
};
