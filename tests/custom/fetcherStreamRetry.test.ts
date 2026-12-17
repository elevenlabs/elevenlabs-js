import { fetcherImpl } from "../../src/core/fetcher/Fetcher";

describe("fetcher stream body retries", () => {
    it("does not retry a one-shot ReadableStream body after retryable status codes", async () => {
        const body = new ReadableStream<Uint8Array>({
            start(controller) {
                controller.enqueue(new TextEncoder().encode("payload"));
                controller.close();
            },
        });

        const fetchFn = jest.fn(async (_url: string, init?: RequestInit) => {
            // Consume the stream on the first attempt; any retry would send an empty body.
            if (init?.body instanceof ReadableStream) {
                await new Response(init.body).arrayBuffer();
            }
            return new Response("upstream unavailable", {
                status: 503,
                headers: { "Content-Type": "text/plain" },
            });
        });

        const result = await fetcherImpl({
            url: "https://example.test/upload",
            method: "POST",
            headers: { "Content-Type": "multipart/form-data; boundary=test" },
            body,
            requestType: "other",
            responseType: "json",
            maxRetries: 2,
            timeoutMs: 5000,
            fetchFn: fetchFn as unknown as typeof fetch,
        });

        expect(fetchFn).toHaveBeenCalledTimes(1);
        expect(result.ok).toBe(false);
        if (!result.ok) {
            expect(result.error).toMatchObject({
                reason: "status-code",
                statusCode: 503,
            });
        }
    });
});
