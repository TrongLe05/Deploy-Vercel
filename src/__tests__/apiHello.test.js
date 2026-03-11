/**
 * @jest-environment node
 */

// Test API route: /api/hello
import { GET } from "@/app/api/hello/route";

describe("GET /api/hello", () => {
    it("should return a JSON response with message", async () => {
        const response = await GET();
        const data = await response.json();

        expect(response.status).toBe(200);
        expect(data.message).toBe("Hello from Next.js API!");
        expect(data.timestamp).toBeDefined();
    });
});
