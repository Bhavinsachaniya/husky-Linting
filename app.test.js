import { describe, it, expect } from "bun:test";
import { add } from "./app.js";

describe("App Tests", () => {
    it("should correctly add two numbers", () => {
        expect(add(2, 3)).toBe(5);
    });

    it("should handle negative numbers", () => {
        expect(add(-1, 1)).toBe(0);
    });
});
