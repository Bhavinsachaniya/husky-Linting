import { describe, it, expect } from "bun:test";
import request from "supertest";
import app from "./express.js";

describe("Express API Tests", () => {
    it("GET /api/test should return 200 and a message", async () => {
        const response = await request(app).get("/api/test");
        expect(response.status).toBe(200);
        expect(response.body).toEqual({ message: "Hello from Express!" });
    });
});
