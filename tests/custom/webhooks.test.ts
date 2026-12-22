import { describe, expect, it } from "@jest/globals";
import { createHmac } from "node:crypto";
import { ElevenLabsClient } from "../../src";

describe("webhook signature verification", () => {
    it("accepts a valid signature when the header separates entries with a comma and a space", async () => {
        const client = new ElevenLabsClient({ apiKey: "test" });
        const payload = { type: "test_event", data: { id: "123" } };
        const body = JSON.stringify(payload);
        const timestamp = Math.floor(Date.now() / 1000).toString();
        const secret = "webhook_secret";
        const signature = createHmac("sha256", secret).update(`${timestamp}.${body}`).digest("hex");

        const event = await client.webhooks.constructEvent(body, `t=${timestamp}, v0=${signature}`, secret);

        expect(event).toEqual(payload);
    });
});
