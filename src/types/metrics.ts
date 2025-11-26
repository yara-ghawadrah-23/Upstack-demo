export interface EMQSummary {
  currentEMQ: number;
  previousEMQ: number;
  lift: number;
  status: "Healthy" | "Warning" | "Critical";
  lastUpdated: string;
}

export interface SessionRow {
  sessionId: string;
  device: string;
  geo: string;
  resolvedTo: string;
  confidence: number; // 0-100
}

export interface AbandonmentUpliftPoint {
  label: string;
  recoveredRevenue: number;
  recoveredOrders: number;
}
