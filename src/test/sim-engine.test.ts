import { describe, expect, it } from "vitest";

import {
  DEFAULT_SETTINGS,
  closeAll,
  createState,
  exitReason,
  levelsFor,
  positionPnl,
  step,
  type Position,
} from "@/lib/sim-engine";

const buy: Position = { id: 1, setupId: 1, symbol: "EURUSD", side: "buy", lot: 1, entry: 1.1, tp: 1.1012, sl: 1.0988, openedAt: 0 };

describe("simulator rules", () => {
  it("every order gets TP and SL at the same pip distance from entry", () => {
    const { tp, sl } = levelsFor("EURUSD", "buy", 1.1, 12, 12);
    expect(tp - 1.1).toBeCloseTo(0.0012, 8);
    expect(1.1 - sl).toBeCloseTo(0.0012, 8);
    const s = levelsFor("EURUSD", "sell", 1.1, 12, 12);
    expect(s.tp).toBeLessThan(1.1);
    expect(s.sl).toBeGreaterThan(1.1);
  });

  it("a 12 pip win on 1 lot of EURUSD is worth 120 simulated dollars", () => {
    expect(positionPnl(buy, 1.1012)).toBe(120);
    expect(positionPnl({ ...buy, side: "sell" }, 1.1012)).toBe(-120);
  });

  it("closes a position when TP or SL is hit", () => {
    expect(exitReason(buy, 1.1013)).toBe("TP");
    expect(exitReason(buy, 1.0987)).toBe("SL");
    expect(exitReason(buy, 1.1)).toBeNull();
  });

  it("never opens more setups than the max open setups cap", () => {
    let s = createState();
    const settings = { ...DEFAULT_SETTINGS, maxOpenSetups: 2, cooldownTicks: 0, tpPips: 10000, slPips: 10000 };
    for (let i = 0; i < 50; i++) s = step(s, settings, "on", () => 0.1);
    expect(new Set(s.positions.map((p) => p.setupId)).size).toBe(2);
  });

  it("opens nothing while paused, and stopping closes every position", () => {
    let s = createState();
    for (let i = 0; i < 20; i++) s = step(s, DEFAULT_SETTINGS, "paused", () => 0.1);
    expect(s.positions).toHaveLength(0);
    for (let i = 0; i < 5; i++) s = step(s, { ...DEFAULT_SETTINGS, cooldownTicks: 0, tpPips: 10000, slPips: 10000 }, "on", () => 0.1);
    expect(s.positions.length).toBeGreaterThan(0);
    const stopped = closeAll(s);
    expect(stopped.positions).toHaveLength(0);
    expect(stopped.closed.every((t) => t.reason === "STOP")).toBe(true);
  });
});
