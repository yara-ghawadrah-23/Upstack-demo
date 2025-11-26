import { PageLayout } from "./components/layout/PageLayout";
import { EMQCard } from "./components/metrics/EMQCard";
import { SessionStitchingTable } from "./components/metrics/SessionStitchingTable";
import { AbandonmentUpliftChart } from "./components/metrics/AbandonmentUpliftChart";
import {
  emqSummaryMock,
  sessionStitchingDataMock,
  abandonmentUpliftDataMock,
} from "./data/mock";

function App() {
  return (
    <PageLayout
      title="Upstack Identity Overview"
      subtitle="Snapshot of EMQ, session stitching, and abandonment uplift for a sample cohort."
    >
      <div className="space-y-5">
        <EMQCard summary={emqSummaryMock} />

        <div className="grid gap-4 md:grid-cols-[minmax(0,2fr)_minmax(0,1.5fr)]">
          <SessionStitchingTable rows={sessionStitchingDataMock} />
          <AbandonmentUpliftChart data={abandonmentUpliftDataMock} />
        </div>
      </div>
    </PageLayout>
  );
}

export default App;
