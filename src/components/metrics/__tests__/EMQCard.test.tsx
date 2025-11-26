import { render, screen } from "@testing-library/react";
import { EMQCard } from "../EMQCard";
import type { EMQSummary } from "../../../types/metrics";
import { describe, expect, it } from "vitest";

const baseSummary: EMQSummary = {
  currentEMQ: 87,
  previousEMQ: 76,
  lift: 11,
  status: "Healthy",
  lastUpdated: "2025-11-24T12:00:00Z",
};

describe("EMQCard", () => {
  it("renders current EMQ and previous comparison", () => {
    render(<EMQCard summary={baseSummary} />);

    expect(screen.getByText("87")).toBeInTheDocument();
    expect(screen.getByText(/vs 76 previous period/i)).toBeInTheDocument();
  });

  it("shows positive lift with up arrow when lift is >= 0", () => {
    render(<EMQCard summary={{ ...baseSummary, lift: 5 }} />);

    expect(screen.getByText(/5 pts/i)).toBeInTheDocument();
    // Check the up arrow is present
    expect(screen.getByText("▲")).toBeInTheDocument();
  });

  it("shows negative lift with down arrow when lift is negative", () => {
    render(<EMQCard summary={{ ...baseSummary, lift: -3 }} />);

    expect(screen.getByText(/3 pts/i)).toBeInTheDocument();
    expect(screen.getByText("▼")).toBeInTheDocument();
  });

  it("shows status pill with correct label", () => {
    render(<EMQCard summary={baseSummary} />);

    expect(screen.getByText(/Status: Healthy/i)).toBeInTheDocument();
  });
});
