import { render, screen } from "@testing-library/react";
import { SessionStitchingTable } from "../SessionStitchingTable";
import type { SessionRow } from "../../../types/metrics";
import { describe, expect, it } from "vitest";

const rows: SessionRow[] = [
  {
    sessionId: "s_123",
    device: "Web",
    geo: "US",
    resolvedTo: "test@example.com",
    confidence: 92,
  },
];

describe("SessionStitchingTable", () => {
  it("renders session rows with correct columns", () => {
    render(<SessionStitchingTable rows={rows} />);

    expect(screen.getByText("Session stitching")).toBeInTheDocument();
    expect(screen.getByText("s_123")).toBeInTheDocument();
    expect(screen.getByText("Web")).toBeInTheDocument();
    expect(screen.getByText("US")).toBeInTheDocument();
    expect(screen.getByText("test@example.com")).toBeInTheDocument();
    expect(screen.getByText(/92%/)).toBeInTheDocument();
  });
});
