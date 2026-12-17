import { join } from "path";
import { Readable } from "stream";
import { newFormData } from "../../src/core/form-data-utils/FormDataWrapper";

async function readStreamToUint8Array(stream: ReadableStream<Uint8Array>): Promise<Uint8Array> {
    const reader = stream.getReader();
    const chunks: Uint8Array[] = [];
    try {
        while (true) {
            const { done, value } = await reader.read();
            if (done) {
                break;
            }
            chunks.push(value);
        }
    } finally {
        reader.releaseLock();
    }
    const totalLength = chunks.reduce((sum, chunk) => sum + chunk.byteLength, 0);
    const out = new Uint8Array(totalLength);
    let offset = 0;
    for (const chunk of chunks) {
        out.set(chunk, offset);
        offset += chunk.byteLength;
    }
    return out;
}

describe("FormDataWrapper streaming multipart uploads", () => {
    it("keeps native FormData untouched for non-stream Blob and Buffer uploads", async () => {
        const wrapper = await newFormData();
        wrapper.append("model_id", "scribe_v1");
        await wrapper.appendFile("blob_file", {
            data: new Blob(["blob bytes"], { type: "audio/mpeg" }),
            filename: "sample.mp3",
        });
        await wrapper.appendFile("buffer_file", {
            data: Buffer.from("buffer bytes"),
            filename: "clip.wav",
            contentType: "audio/wav",
        });

        const request = wrapper.getRequest();

        expect(request.body).toBeInstanceOf(FormData);
        expect(request.headers).toEqual({});
        expect(request.duplex).toBe("half");

        const fd = request.body as FormData;
        expect(fd.get("model_id")).toBe("scribe_v1");
        expect((fd.get("blob_file") as File).name).toBe("sample.mp3");
        expect(await (fd.get("blob_file") as File).text()).toBe("blob bytes");
        expect((fd.get("buffer_file") as File).name).toBe("clip.wav");
        expect(await (fd.get("buffer_file") as File).text()).toBe("buffer bytes");
    });

    it("produces valid RFC 7578 multipart output for mixed fields, Blobs, Node Readable, and Web ReadableStream", async () => {
        const wrapper = await newFormData();
        wrapper.append("model_id", "scribe_v1");
        await wrapper.appendFile("static_blob", {
            data: new Blob(["static-data"], { type: "text/plain" }),
            filename: "notes.txt",
        });

        const nodeStream = Readable.from([Buffer.from("node-"), Buffer.from("audio-bytes")]);
        await wrapper.appendFile("node_file", {
            data: nodeStream,
            filename: "recording.mp3",
            contentType: "audio/mpeg",
        });

        wrapper.append("language_code", "en");

        const webStream = new ReadableStream<Uint8Array>({
            start(controller) {
                controller.enqueue(new TextEncoder().encode("web-"));
                controller.enqueue(new Uint8Array(0)); // empty chunk should be skipped cleanly
                controller.enqueue(new TextEncoder().encode("audio-bytes"));
                controller.close();
            },
        });
        await wrapper.appendFile("web_file", {
            data: webStream,
            filename: "voice.ogg",
            contentType: "audio/ogg",
        });

        const request = wrapper.getRequest();

        expect(request.body).toBeInstanceOf(ReadableStream);
        expect(request.duplex).toBe("half");
        expect(request.headers["Content-Type"]).toMatch(/^multipart\/form-data; boundary=[A-Za-z0-9-]+$/);

        const boundary = request.headers["Content-Type"].split("boundary=")[1];
        const rawBytes = await readStreamToUint8Array(request.body as ReadableStream<Uint8Array>);
        const rawText = new TextDecoder().decode(rawBytes);

        // Verify strict RFC 7578 CRLF framing and closing boundary
        expect(rawText.startsWith(`--${boundary}\r\n`)).toBe(true);
        expect(rawText.endsWith(`--${boundary}--\r\n`)).toBe(true);

        // Verify native Fetch multipart parser parses every field & file identically
        const parsed = await new Response(rawBytes, { headers: request.headers }).formData();
        expect(parsed.get("model_id")).toBe("scribe_v1");
        expect(parsed.get("language_code")).toBe("en");

        const staticFile = parsed.get("static_blob") as File;
        expect(staticFile.name).toBe("notes.txt");
        expect(staticFile.type).toBe("text/plain");
        expect(await staticFile.text()).toBe("static-data");

        const nodeFile = parsed.get("node_file") as File;
        expect(nodeFile.name).toBe("recording.mp3");
        expect(nodeFile.type).toBe("audio/mpeg");
        expect(await nodeFile.text()).toBe("node-audio-bytes");

        const webFile = parsed.get("web_file") as File;
        expect(webFile.name).toBe("voice.ogg");
        expect(webFile.type).toBe("audio/ogg");
        expect(await webFile.text()).toBe("web-audio-bytes");

        // Verify stream reader lock was released on completion
        expect(webStream.locked).toBe(false);
    });

    it("consumes a Web ReadableStream lazily chunk-by-chunk (0 chunks read before body is pulled)", async () => {
        const chunks = ["chunk-1", "chunk-2", "chunk-3"];
        let pulledCount = 0;

        const webStream = new ReadableStream<Uint8Array>(
            {
                pull(controller) {
                    if (pulledCount < chunks.length) {
                        controller.enqueue(new TextEncoder().encode(chunks[pulledCount]));
                        pulledCount++;
                    } else {
                        controller.close();
                    }
                },
            },
            { highWaterMark: 0 },
        );

        const wrapper = await newFormData();
        await wrapper.appendFile("audio", {
            data: webStream,
            filename: "large.wav",
            contentType: "audio/wav",
        });

        // 0 chunks read after appendFile
        await new Promise((resolve) => setTimeout(resolve, 10));
        expect(pulledCount).toBe(0);

        const request = wrapper.getRequest();
        // 0 chunks read after getRequest before consumer pulls
        await new Promise((resolve) => setTimeout(resolve, 10));
        expect(pulledCount).toBe(0);
        expect(webStream.locked).toBe(false);

        const reader = (request.body as ReadableStream<Uint8Array>).getReader();
        const collected: Uint8Array[] = [];
        try {
            // 1st pull returns only the multipart part header — source still untouched
            const headerRead = await reader.read();
            expect(headerRead.done).toBe(false);
            collected.push(headerRead.value as Uint8Array);
            expect(pulledCount).toBe(0);

            // Next pulls read strictly one chunk at a time
            const firstChunk = await reader.read();
            expect(firstChunk.done).toBe(false);
            collected.push(firstChunk.value as Uint8Array);
            expect(pulledCount).toBe(1);

            const secondChunk = await reader.read();
            expect(secondChunk.done).toBe(false);
            collected.push(secondChunk.value as Uint8Array);
            expect(pulledCount).toBe(2);

            const thirdChunk = await reader.read();
            expect(thirdChunk.done).toBe(false);
            collected.push(thirdChunk.value as Uint8Array);
            expect(pulledCount).toBe(3);

            // Drain remaining trailer + closing boundary
            while (true) {
                const next = await reader.read();
                if (next.done) {
                    break;
                }
                collected.push(next.value);
            }
        } finally {
            reader.releaseLock();
        }

        const total = new TextDecoder().decode(Buffer.concat(collected));
        expect(total).toContain("chunk-1chunk-2chunk-3");
        expect(webStream.locked).toBe(false);
    });

    it("consumes a Node Readable stream lazily chunk-by-chunk (0 chunks read before body is pulled)", async () => {
        let yieldedCount = 0;
        async function* generateChunks() {
            for (const part of ["alpha-", "beta-", "gamma"]) {
                yieldedCount++;
                yield Buffer.from(part);
            }
        }

        const nodeStream = Readable.from(generateChunks(), { highWaterMark: 1 });
        const wrapper = await newFormData();
        await wrapper.appendFile("audio", {
            data: nodeStream,
            filename: "stream.mp3",
            contentType: "audio/mpeg",
        });

        await new Promise((resolve) => setTimeout(resolve, 10));
        expect(yieldedCount).toBe(0);

        const request = wrapper.getRequest();
        await new Promise((resolve) => setTimeout(resolve, 10));
        expect(yieldedCount).toBe(0);

        const reader = (request.body as ReadableStream<Uint8Array>).getReader();
        const collected: Uint8Array[] = [];
        try {
            // Part header read does not pull from Node stream yet
            const headerRead = await reader.read();
            expect(headerRead.done).toBe(false);
            collected.push(headerRead.value as Uint8Array);
            expect(yieldedCount).toBe(0);

            // Pull first chunk — must not have drained the entire stream
            const firstChunk = await reader.read();
            expect(firstChunk.done).toBe(false);
            collected.push(firstChunk.value as Uint8Array);
            expect(yieldedCount).toBeLessThan(3);

            while (true) {
                const next = await reader.read();
                if (next.done) {
                    break;
                }
                collected.push(next.value);
            }
        } finally {
            reader.releaseLock();
        }

        expect(yieldedCount).toBe(3);
        const total = new TextDecoder().decode(Buffer.concat(collected));
        expect(total).toContain("alpha-beta-gamma");
    });

    it("escapes quotes and CRLF characters in field names, filenames, and content-type headers", async () => {
        const wrapper = await newFormData();
        wrapper.append('field"with\r\nname', "ok");
        await wrapper.appendFile("file", {
            data: Readable.from(["payload"]),
            filename: 'evil"name\r\nX-Injected: bad.wav',
            contentType: "audio/wav\r\nX-Evil: injected",
        });

        const request = wrapper.getRequest();
        const rawBytes = await readStreamToUint8Array(request.body as ReadableStream<Uint8Array>);
        const rawText = new TextDecoder().decode(rawBytes);

        expect(rawText).toContain('name="field%22with%0D%0Aname"');
        expect(rawText).toContain('filename="evil%22name%0D%0AX-Injected: bad.wav"');
        expect(rawText).toContain("Content-Type: audio/wavX-Evil: injected\r\n");
        expect(rawText).not.toContain("\r\nX-Injected:");
        expect(rawText).not.toContain("\r\nX-Evil:");
    });

    it("propagates Web ReadableStream errors, releases reader lock, and cleans up remaining streams", async () => {
        const boom = new Error("web stream failure");
        let reads = 0;
        const failingWebStream = new ReadableStream<Uint8Array>(
            {
                pull(controller) {
                    reads++;
                    if (reads === 1) {
                        controller.enqueue(new TextEncoder().encode("partial"));
                    } else {
                        controller.error(boom);
                    }
                },
            },
            { highWaterMark: 0 },
        );

        let secondCancelled = false;
        const secondStream = new ReadableStream<Uint8Array>({
            cancel() {
                secondCancelled = true;
            },
        });

        const wrapper = await newFormData();
        await wrapper.appendFile("first", { data: failingWebStream, filename: "first.bin" });
        await wrapper.appendFile("second", { data: secondStream, filename: "second.bin" });

        const request = wrapper.getRequest();
        await expect(readStreamToUint8Array(request.body as ReadableStream<Uint8Array>)).rejects.toThrow(
            "web stream failure",
        );

        expect(failingWebStream.locked).toBe(false);
        expect(secondCancelled).toBe(true);
    });

    it("propagates Node Readable errors cleanly", async () => {
        const failingNodeStream = new Readable({
            read() {
                this.destroy(new Error("node stream failure"));
            },
        });

        const wrapper = await newFormData();
        await wrapper.appendFile("file", { data: failingNodeStream, filename: "broken.bin" });

        const request = wrapper.getRequest();
        await expect(readStreamToUint8Array(request.body as ReadableStream<Uint8Array>)).rejects.toThrow(
            "node stream failure",
        );
    });

    it("propagates cancel() to active Web ReadableStream and releases lock, plus cleans up remaining parts", async () => {
        let cancelReason: unknown;
        const activeWebStream = new ReadableStream<Uint8Array>(
            {
                pull(controller) {
                    controller.enqueue(new TextEncoder().encode("chunk"));
                },
                cancel(reason) {
                    cancelReason = reason;
                },
            },
            { highWaterMark: 0 },
        );

        const trailingNodeStream = new Readable({
            read() {
                // never emits
            },
        });

        const wrapper = await newFormData();
        await wrapper.appendFile("first", { data: activeWebStream, filename: "first.bin" });
        await wrapper.appendFile("second", { data: trailingNodeStream, filename: "second.bin" });

        const request = wrapper.getRequest();
        const body = request.body as ReadableStream<Uint8Array>;
        const reader = body.getReader();

        // Read part header + 1 chunk so activeWebStream is locked & active
        await reader.read();
        await reader.read();
        expect(activeWebStream.locked).toBe(true);

        await reader.cancel("user-aborted");
        reader.releaseLock();

        expect(cancelReason).toBe("user-aborted");
        expect(activeWebStream.locked).toBe(false);
        expect(trailingNodeStream.destroyed).toBe(true);
    });

    it("propagates cancel() to active Node Readable stream", async () => {
        const activeNodeStream = new Readable({
            read() {
                this.push(Buffer.from("chunk"));
            },
        });

        const wrapper = await newFormData();
        await wrapper.appendFile("file", { data: activeNodeStream, filename: "live.bin" });

        const request = wrapper.getRequest();
        const reader = (request.body as ReadableStream<Uint8Array>).getReader();

        await reader.read(); // header
        await reader.read(); // first chunk
        await reader.cancel("stop-upload");
        reader.releaseLock();

        expect(activeNodeStream.destroyed).toBe(true);
    });

    it('falls back to filename "blob" for path uploads with an empty filename', async () => {
        const wrapper = await newFormData();
        await wrapper.appendFile("file", {
            path: join(__dirname, "fixtures", "voice_sample.mp3"),
            filename: "",
        });

        const request = wrapper.getRequest();
        expect(request.body).toBeInstanceOf(ReadableStream);

        const rawBytes = await readStreamToUint8Array(request.body as ReadableStream<Uint8Array>);
        const rawText = new TextDecoder().decode(rawBytes);
        expect(rawText).toContain('name="file"; filename="blob"');

        const parsed = await new Response(rawBytes, { headers: request.headers }).formData();
        const file = parsed.get("file") as File;
        expect(file.name).toBe("blob");
        expect(file.size).toBeGreaterThan(0);
    });

    it("opens path uploads lazily and rejects missing files cleanly without uncaught exceptions", async () => {
        const uncaught = jest.fn();
        process.on("uncaughtException", uncaught);
        try {
            const missingPath = `/tmp/opencode/does-not-exist-${Date.now()}-${Math.random()}.bin`;
            const wrapper = await newFormData();

            // appendFile must not eagerly open/stat the path or emit an error.
            await expect(
                wrapper.appendFile("file", { path: missingPath, filename: "missing.bin" }),
            ).resolves.toBeUndefined();
            await new Promise((resolve) => setTimeout(resolve, 20));
            expect(uncaught).not.toHaveBeenCalled();

            const request = wrapper.getRequest();
            await expect(readStreamToUint8Array(request.body as ReadableStream<Uint8Array>)).rejects.toMatchObject({
                code: "ENOENT",
            });
            await new Promise((resolve) => setTimeout(resolve, 20));
            expect(uncaught).not.toHaveBeenCalled();
        } finally {
            process.off("uncaughtException", uncaught);
        }
    });

    it("captures unread Node stream errors before pull instead of crashing the process", async () => {
        const uncaught = jest.fn();
        process.on("uncaughtException", uncaught);
        try {
            const earlyError = new Readable({
                read() {
                    // never emits chunks
                },
            });
            const wrapper = await newFormData();
            await wrapper.appendFile("file", { data: earlyError, filename: "early.bin" });

            earlyError.destroy(new Error("early node failure"));
            await new Promise((resolve) => setTimeout(resolve, 20));
            expect(uncaught).not.toHaveBeenCalled();

            const request = wrapper.getRequest();
            await expect(readStreamToUint8Array(request.body as ReadableStream<Uint8Array>)).rejects.toThrow(
                "early node failure",
            );
            expect(uncaught).not.toHaveBeenCalled();
        } finally {
            process.off("uncaughtException", uncaught);
        }
    });

    it("does not crash when cleanup destroys unread Node streams with an Error reason", async () => {
        const uncaught = jest.fn();
        process.on("uncaughtException", uncaught);
        try {
            const activeWebStream = new ReadableStream<Uint8Array>(
                {
                    pull(controller) {
                        controller.enqueue(new TextEncoder().encode("chunk"));
                    },
                },
                { highWaterMark: 0 },
            );
            const unreadNodeStream = new Readable({
                read() {
                    // never read before cleanup
                },
            });

            const wrapper = await newFormData();
            await wrapper.appendFile("first", { data: activeWebStream, filename: "first.bin" });
            await wrapper.appendFile("second", { data: unreadNodeStream, filename: "second.bin" });

            const request = wrapper.getRequest();
            const reader = (request.body as ReadableStream<Uint8Array>).getReader();
            await reader.read(); // first part header
            await reader.read(); // first chunk activates web source
            await reader.cancel(new Error("abort cleanup reason"));
            reader.releaseLock();

            await new Promise((resolve) => setTimeout(resolve, 20));
            expect(unreadNodeStream.destroyed).toBe(true);
            expect(uncaught).not.toHaveBeenCalled();
        } finally {
            process.off("uncaughtException", uncaught);
        }
    });

    it("handles cancel() while a source read is pending without double-releasing the reader lock", async () => {
        let sourcePullStarted!: () => void;
        const sourcePullStartedPromise = new Promise<void>((resolve) => {
            sourcePullStarted = resolve;
        });
        const sourceStream = new ReadableStream<Uint8Array>(
            {
                pull() {
                    sourcePullStarted();
                    return new Promise<void>(() => {
                        // keep the read pending until cancellation
                    });
                },
            },
            { highWaterMark: 0 },
        );

        const wrapper = await newFormData();
        await wrapper.appendFile("file", { data: sourceStream, filename: "slow.bin" });

        const request = wrapper.getRequest();
        const reader = (request.body as ReadableStream<Uint8Array>).getReader();
        await reader.read(); // part header; source not yet locked
        const pendingRead = reader.read(); // part body; source reader.read() stays pending
        await sourcePullStartedPromise;
        expect(sourceStream.locked).toBe(true);

        const releaseSpy = jest.spyOn(ReadableStreamDefaultReader.prototype, "releaseLock");
        try {
            await expect(reader.cancel("mid-read-cancel")).resolves.toBeUndefined();
            await expect(pendingRead).resolves.toEqual({ done: true, value: undefined });
            await new Promise((resolve) => setTimeout(resolve, 10));
            expect(releaseSpy).toHaveBeenCalledTimes(1);
        } finally {
            releaseSpy.mockRestore();
            reader.releaseLock();
        }
        expect(sourceStream.locked).toBe(false);
    });
});
