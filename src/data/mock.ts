import type { EMQSummary, SessionRow, AbandonmentUpliftPoint } from "../types/metrics";

export const emqSummaryMock: EMQSummary = {
  currentEMQ: 87,
  previousEMQ: 76,
  lift: 11,
  status: "Healthy",
  lastUpdated: "2025-11-24T12:00:00Z",
};

export const sessionStitchingDataMock: SessionRow[] = [
  {
    sessionId: "s_913ab",
    device: "iOS App",
    geo: "US",
    resolvedTo: "john.doe@example.com",
    confidence: 92,
  },
  {
    sessionId: "s_3ff29",
    device: "Web",
    geo: "UK",
    resolvedTo: "Guest → jane@brand.com",
    confidence: 86,
  },
  {
    sessionId: "s_a77c1",
    device: "Android",
    geo: "DE",
    resolvedTo: "anonymous → Klaviyo profile",
    confidence: 81,
  },
  {
    sessionId: "s_77dfa",
    device: "Web",
    geo: "FR",
    resolvedTo: "Existing customer",
    confidence: 95,
  },
];

export const abandonmentUpliftDataMock: AbandonmentUpliftPoint[] = [
  { label: "Baseline", recoveredRevenue: 1000, recoveredOrders: 160 },
  { label: "With Upstack Data", recoveredRevenue: 1100, recoveredOrders: 245 },
];
