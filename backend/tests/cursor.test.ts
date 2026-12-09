import { describe, expect, it } from "vitest";
import { decodeCursor, encodeCursor } from "../src/cursor.js";

describe("history cursor", () => {
  it("round-trips a valid cursor", () => {
    const cursor = {
      createdAt: "2026-12-09T10:00:00.000Z",
      id: "c8b0a8e4-5b3f-4b2d-9d3b-1d0e5b6c7a8f"
    };
    expect(decodeCursor(encodeCursor(cursor))).toEqual(cursor);
  });

  it("rejects malformed payloads", () => {
    expect(() => decodeCursor("not-a-cursor")).toThrow("Invalid cursor");
    expect(() => decodeCursor(Buffer.from(JSON.stringify({ id: "bad" })).toString("base64url"))).toThrow("Invalid cursor");
  });

  it("rejects oversized cursors", () => {
    expect(() => decodeCursor("a".repeat(513))).toThrow("Invalid cursor");
  });
});
