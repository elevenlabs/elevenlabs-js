import { toMultipartDataPart, type Uploadable } from "../../core/file/index";
import { toJson } from "../../core/json";

export interface FormDataRequest<Body> {
    body: Body;
    headers: Record<string, string>;
    duplex?: "half";
}

export async function newFormData(): Promise<FormDataWrapper> {
    return new FormDataWrapper();
}

type StreamLike = {
    read?: () => unknown;
    pipe?: (dest: unknown) => unknown;
    destroy?: (error?: Error) => unknown;
} & unknown;

type AsyncIterableStream = AsyncIterable<unknown> & {
    destroy?: (error?: Error) => unknown;
};

type MultipartPart =
    | { kind: "field"; key: string; value: string }
    | { kind: "blob"; key: string; blob: Blob; filename?: string }
    | {
          kind: "stream";
          key: string;
          stream: ReadableStream | AsyncIterableStream;
          filename?: string;
          contentType?: string;
      };

const textEncoder = new TextEncoder();
const CRLF = textEncoder.encode("\r\n");

export class FormDataWrapper {
    private fd: FormData | null = new FormData();
    private parts: MultipartPart[] = [];
    private hasStreamPart = false;

    public async setup(): Promise<void> {
        // noop
    }

    public append(key: string, value: unknown): void {
        const stringValue = String(value);
        this.parts.push({ kind: "field", key, value: stringValue });
        if (!this.hasStreamPart && this.fd != null) {
            this.fd.append(key, stringValue);
        }
    }

    public async appendFile(key: string, value: Uploadable): Promise<void> {
        if (value == null) {
            throw new Error(
                `File upload for "${key}" received ${value === null ? "null" : "undefined"}. The generated code should not call appendFile with null/undefined — check that optional file fields are guarded before this call.`,
            );
        }
        const { data, filename, contentType } = await toMultipartDataPart(value);
        if (isReadableStream(data) || isStreamLike(data)) {
            if (!isReadableStream(data) && !isAsyncIterable(data)) {
                throw new Error(
                    `Unsupported stream type: ${typeof data}. Expected Node.js Readable stream or Web ReadableStream.`,
                );
            }
            this.hasStreamPart = true;
            this.fd = null;
            this.parts.push({
                kind: "stream",
                key,
                stream: data,
                filename,
                contentType,
            });
            return;
        }

        const blob = convertToBlob(data, contentType);
        this.parts.push({ kind: "blob", key, blob, filename });
        if (!this.hasStreamPart && this.fd != null) {
            if (filename) {
                this.fd.append(key, blob, filename);
            } else {
                this.fd.append(key, blob);
            }
        }
    }

    public getRequest(): FormDataRequest<FormData | ReadableStream<Uint8Array>> {
        if (!this.hasStreamPart) {
            return {
                body: this.fd ?? new FormData(),
                headers: {},
                duplex: "half" as const,
            };
        }

        const boundary = generateBoundary();
        const body = createMultipartStream(this.parts, boundary);
        return {
            body,
            headers: {
                "Content-Type": `multipart/form-data; boundary=${boundary}`,
            },
            duplex: "half" as const,
        };
    }
}

function generateBoundary(): string {
    const bytes = new Uint8Array(16);
    if (typeof globalThis.crypto?.getRandomValues === "function") {
        globalThis.crypto.getRandomValues(bytes);
    } else {
        for (let i = 0; i < bytes.length; i++) {
            bytes[i] = Math.floor(Math.random() * 256);
        }
    }
    let hex = "";
    for (let i = 0; i < bytes.length; i++) {
        hex += bytes[i].toString(16).padStart(2, "0");
    }
    return `----ElevenLabsFormBoundary${hex}`;
}

function escapeDispositionValue(value: string): string {
    return value.replace(/\r/g, "%0D").replace(/\n/g, "%0A").replace(/"/g, "%22");
}

function sanitizeHeaderValue(value: string): string {
    return value.replace(/[\r\n]/g, "");
}

function toUint8Array(chunk: unknown): Uint8Array {
    if (chunk instanceof Uint8Array) {
        return new Uint8Array(chunk.buffer, chunk.byteOffset, chunk.byteLength);
    }
    if (ArrayBuffer.isView(chunk)) {
        return new Uint8Array(chunk.buffer, chunk.byteOffset, chunk.byteLength);
    }
    if (chunk instanceof ArrayBuffer) {
        return new Uint8Array(chunk);
    }
    if (typeof chunk === "string") {
        return textEncoder.encode(chunk);
    }
    throw new TypeError(
        `Unsupported stream chunk type: ${typeof chunk}. Expected Uint8Array, ArrayBufferView, ArrayBuffer, or string.`,
    );
}

type ActiveSource =
    | { kind: "web"; reader: ReadableStreamDefaultReader<unknown> }
    | { kind: "node"; iterator: AsyncIterator<unknown>; stream: AsyncIterableStream };

function createMultipartStream(parts: MultipartPart[], boundary: string): ReadableStream<Uint8Array> {
    let partIndex = 0;
    let phase: "part-header" | "part-body" | "part-trailer" | "done" = "part-header";
    let activeSource: ActiveSource | null = null;

    async function releaseActiveSource(cancel: boolean, reason?: unknown): Promise<void> {
        const source = activeSource;
        activeSource = null;
        if (source == null) {
            return;
        }
        if (source.kind === "web") {
            try {
                if (cancel) {
                    await source.reader.cancel(reason);
                }
            } finally {
                source.reader.releaseLock();
            }
            return;
        }
        if (cancel) {
            try {
                if (typeof source.iterator.return === "function") {
                    await source.iterator.return();
                }
            } finally {
                if (typeof source.stream.destroy === "function") {
                    source.stream.destroy(reason instanceof Error ? reason : undefined);
                }
            }
        }
    }

    async function cleanupRemainingParts(fromIndex: number, reason?: unknown): Promise<void> {
        for (let i = fromIndex; i < parts.length; i++) {
            const part = parts[i];
            if (part.kind !== "stream") {
                continue;
            }
            if (isReadableStream(part.stream)) {
                if (!part.stream.locked) {
                    try {
                        await part.stream.cancel(reason);
                    } catch {
                        // ignore secondary cancel errors during cleanup
                    }
                }
            } else if (typeof part.stream.destroy === "function") {
                part.stream.destroy(reason instanceof Error ? reason : undefined);
            }
        }
    }

    return new ReadableStream<Uint8Array>(
        {
            async pull(controller) {
                while (true) {
                    if (phase === "done") {
                        controller.close();
                        return;
                    }

                    if (partIndex >= parts.length) {
                        phase = "done";
                        controller.enqueue(textEncoder.encode(`--${boundary}--\r\n`));
                        return;
                    }

                    const part = parts[partIndex];

                    if (phase === "part-header") {
                        if (part.kind === "field") {
                            const chunk = textEncoder.encode(
                                `--${boundary}\r\n` +
                                    `Content-Disposition: form-data; name="${escapeDispositionValue(part.key)}"\r\n` +
                                    `\r\n` +
                                    `${part.value}\r\n`,
                            );
                            partIndex++;
                            controller.enqueue(chunk);
                            return;
                        }

                        const filename = part.filename || "blob";
                        const contentType =
                            part.kind === "blob"
                                ? part.blob.type || "application/octet-stream"
                                : part.contentType || "application/octet-stream";

                        const headerChunk = textEncoder.encode(
                            `--${boundary}\r\n` +
                                `Content-Disposition: form-data; name="${escapeDispositionValue(part.key)}"; filename="${escapeDispositionValue(filename)}"\r\n` +
                                `Content-Type: ${sanitizeHeaderValue(contentType)}\r\n` +
                                `\r\n`,
                        );
                        phase = "part-body";
                        controller.enqueue(headerChunk);
                        return;
                    }

                    if (phase === "part-body") {
                        if (activeSource == null) {
                            if (part.kind === "blob") {
                                activeSource = { kind: "web", reader: part.blob.stream().getReader() };
                            } else if (part.kind === "stream") {
                                if (isReadableStream(part.stream)) {
                                    activeSource = { kind: "web", reader: part.stream.getReader() };
                                } else {
                                    activeSource = {
                                        kind: "node",
                                        iterator: part.stream[Symbol.asyncIterator](),
                                        stream: part.stream,
                                    };
                                }
                            }
                        }

                        if (activeSource == null) {
                            phase = "part-trailer";
                            continue;
                        }

                        let done = false;
                        let value: unknown;

                        if (activeSource.kind === "web") {
                            const reader = activeSource.reader;
                            let shouldRelease = false;
                            try {
                                const result = await reader.read();
                                done = result.done;
                                value = result.value;
                                if (done) {
                                    shouldRelease = true;
                                }
                            } catch (err) {
                                shouldRelease = true;
                                await cleanupRemainingParts(partIndex + 1, err);
                                throw err;
                            } finally {
                                if (shouldRelease) {
                                    activeSource = null;
                                    reader.releaseLock();
                                }
                            }
                            if (done) {
                                phase = "part-trailer";
                                continue;
                            }
                        } else {
                            const { iterator, stream } = activeSource;
                            try {
                                const result = await iterator.next();
                                done = Boolean(result.done);
                                value = result.value;
                            } catch (err) {
                                activeSource = null;
                                if (typeof stream.destroy === "function") {
                                    stream.destroy();
                                }
                                await cleanupRemainingParts(partIndex + 1, err);
                                throw err;
                            }
                            if (done) {
                                activeSource = null;
                                phase = "part-trailer";
                                continue;
                            }
                        }

                        let bytes: Uint8Array;
                        try {
                            bytes = toUint8Array(value);
                        } catch (err) {
                            try {
                                await releaseActiveSource(true, err);
                            } finally {
                                await cleanupRemainingParts(partIndex + 1, err);
                            }
                            throw err;
                        }

                        if (bytes.byteLength > 0) {
                            controller.enqueue(bytes);
                            return;
                        }
                        continue;
                    }

                    if (phase === "part-trailer") {
                        partIndex++;
                        phase = "part-header";
                        controller.enqueue(CRLF);
                        return;
                    }
                }
            },
            async cancel(reason) {
                const hadActiveSource = activeSource != null;
                phase = "done";
                try {
                    await releaseActiveSource(true, reason);
                } finally {
                    await cleanupRemainingParts(hadActiveSource ? partIndex + 1 : partIndex, reason);
                }
            },
        },
        { highWaterMark: 0 },
    );
}

function isStreamLike(value: unknown): value is StreamLike {
    return typeof value === "object" && value != null && ("read" in value || "pipe" in value);
}

function isReadableStream(value: unknown): value is ReadableStream {
    return typeof value === "object" && value != null && "getReader" in value;
}

function isAsyncIterable(value: unknown): value is AsyncIterableStream {
    return (
        typeof value === "object" &&
        value != null &&
        Symbol.asyncIterator in value &&
        typeof (value as AsyncIterable<unknown>)[Symbol.asyncIterator] === "function"
    );
}

function isBuffer(value: unknown): value is Buffer {
    return typeof Buffer !== "undefined" && Buffer.isBuffer && Buffer.isBuffer(value);
}

function isArrayBufferView(value: unknown): value is ArrayBufferView {
    return ArrayBuffer.isView(value);
}

function convertToBlob(value: unknown, contentType?: string): Blob {
    if (value instanceof Blob) {
        return value;
    }

    if (isBuffer(value)) {
        return new Blob([value as BlobPart], { type: contentType });
    }

    if (value instanceof ArrayBuffer) {
        return new Blob([value], { type: contentType });
    }

    if (isArrayBufferView(value)) {
        return new Blob([value as BlobPart], { type: contentType });
    }

    if (typeof value === "string") {
        return new Blob([value], { type: contentType });
    }

    if (typeof value === "object" && value !== null) {
        return new Blob([toJson(value)], { type: contentType ?? "application/json" });
    }

    return new Blob([String(value)], { type: contentType });
}
