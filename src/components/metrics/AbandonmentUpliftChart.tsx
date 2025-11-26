import type { FC } from "react";
import type { AbandonmentUpliftPoint } from "../../types/metrics";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

interface AbandonmentUpliftChartProps {
  data: AbandonmentUpliftPoint[];
}

export const AbandonmentUpliftChart: FC<AbandonmentUpliftChartProps> = ({ data }) => {
  const baseline = data[0]?.recoveredRevenue ?? 0;
  const withUpstack = data[1]?.recoveredRevenue ?? 0;
  const delta = baseline > 0 ? ((withUpstack - baseline) / baseline) * 100 : 0;

  return (
    <section className="flex h-full flex-col rounded-2xl bg-white p-4 text-slate-900 shadow-xl shadow-slate-950/10">
      <div className="mb-3">
        <h2 className="text-sm font-semibold md:text-base">Abandonment flow uplift</h2>
        <p className="mt-0.5 text-xs text-slate-500">
          Recovered revenue before vs. after identity resolution &amp; CAPI.
        </p>
      </div>

      <div className="mt-1 h-56 md:h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 8, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="label" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="recoveredRevenue" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <p className="mt-3 text-xs text-slate-600 md:text-sm">
        <span className="font-semibold">
          {delta >= 0 ? "+" : "-"}
          {Math.abs(delta).toFixed(1)}% recovered revenue uplift
        </span>{" "}
        in this cohort after turning more anonymous sessions into identified shoppers.
      </p>
    </section>
  );
};
