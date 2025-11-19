import { describe, it, expect } from "vitest";
import { PageTurnSimulation } from "../physics/PageTurnSimulation";

describe("PageTurnSimulation", () => {
  it("should initialize with default values", () => {
    const sim = new PageTurnSimulation();
    expect(sim.angle).toBe(0);
    expect(sim.velocity).toBe(0);
  });

  it("should update angle and velocity over time", () => {
    const sim = new PageTurnSimulation();
    sim.applyForce(1);

    sim.update(0.016, 0); // targetAngle = 0

    expect(sim.velocity).not.toBe(0);
    expect(sim.angle).not.toBe(0);
  });

  it("should reset correctly", () => {
    const sim = new PageTurnSimulation();
    sim.applyForce(2);

    sim.update(0.016, 0);

    sim.reset();

    expect(sim.angle).toBe(0);
    expect(sim.velocity).toBe(0);
  });
});
