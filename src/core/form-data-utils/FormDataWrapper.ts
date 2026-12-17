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
    on?: (event: string, listener: (...args: unknown[]) => void) => unknown;
    errored?: unknown;
    destroyed?: boolean;
};

type NodeErrorGuard = {
    stream: AsyncIterableStream;
    capturedError: { value: unknown } | null;
    listener: ((error: unknown) => void) | null;
};

type PathUploadable = {
    path: string;
    filename?: string;
    contentType?: string;
};

type MultipartPart =
    | { kind: "field"; key: string; value: string }
    | { kind: "blob"; key: string; blob: Blob; filename?: string }
    | {
          kind: "stream";
          key: string;
          stream: ReadableStream | AsyncIterableStream;
          nodeGuard?: NodeErrorGuard;
          filename?: string;
          contentType?: string;
      }
    | {
          kind: "path";
          key: string;
          path: string;
          filename: string;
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

        // Store path uploads lazily so abandoned requests never open/leak a file
        // descriptor, and missing/unreadable files reject inside the multipart stream.
        if (isPathUploadable(value)) {
            this.hasStreamPart = true;
            this.fd = null;
            this.parts.push({
                kind: "path",
                key,
                path: value.path,
                filename: value.filename ?? getFilenameFromPath(value.path) ?? "blob",
                contentType: value.contentType,
            });
            return;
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
            const nodeGuard = isReadableStream(data) ? undefined : attachNodeErrorGuard(data);
            this.parts.push({
                kind: "stream",
                key,
                stream: data,
                nodeGuard,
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

function attachNodeErrorGuard(stream: AsyncIterableStream): NodeErrorGuard {
    const guard: NodeErrorGuard = {
        stream,
        capturedError: null,
        listener: null,
    };
    if (typeof stream.on === "function") {
        const listener = (error: unknown) => {
            if (guard.capturedError === null) {
                guard.capturedError = { value: error };
            }
        };
        guard.listener = listener;
        try {
            stream.on("error", listener);
        } catch {
            guard.listener = null;
        }
    }
    return guard;
}

function getCapturedNodeError(guard: NodeErrorGuard): { value: unknown } | null {
    if (guard.capturedError !== null) {
        return guard.capturedError;
    }
    if (guard.stream.errored != null) {
        return { value: guard.stream.errored };
    }
    return null;
}

function destroyNodeStream(
    stream: AsyncIterableStream,
    guard: NodeErrorGuard | null | undefined,
    reason?: unknown,
): void {
    if (typeof stream.destroy !== "function") {
        return;
    }
    let canEmitError = guard?.listener != null;
    if (!canEmitError && typeof stream.on === "function") {
        try {
            stream.on("error", () => {
                // Prevent an unhandled 'error' event during best-effort cleanup.
            });
            canEmitError = true;
        } catch {
            canEmitError = false;
        }
    }
    try {
        stream.destroy(reason instanceof Error && canEmitError ? reason : undefined);
    } catch {
        // Best-effort cleanup: destroy failures should not mask the original error.
    }
}

type WebActiveSource = {
    kind: "web";
    reader: ReadableStreamDefaultReader<unknown>;
    released: boolean;
};

type NodeActiveSource = {
    kind: "node";
    iterator: AsyncIterator<unknown>;
    stream: AsyncIterableStream;
    guard: NodeErrorGuard | null;
};

type ActiveSource = WebActiveSource | NodeActiveSource;

function createMultipartStream(parts: MultipartPart[], boundary: string): ReadableStream<Uint8Array> {
    let partIndex = 0;
    let phase: "part-header" | "part-body" | "part-trailer" | "done" = "part-header";
    let cancelled = false;
    let activeSource: ActiveSource | null = null;

    function releaseWebReader(source: WebActiveSource): void {
        if (source.released) {
            return;
        }
        source.released = true;
        if (activeSource === source) {
            activeSource = null;
        }
        try {
            source.reader.releaseLock();
        } catch {
            // The lock may already have been released by a concurrent cancel/read path.
        }
    }

    async function releaseActiveSource(cancel: boolean, reason?: unknown): Promise<void> {
        const source = activeSource;
        activeSource = null;
        if (source == null) {
            return;
        }
        if (source.kind === "web") {
            try {
                if (cancel && !source.released) {
                    await source.reader.cancel(reason);
                }
            } finally {
                releaseWebReader(source);
            }
            return;
        }
        if (cancel) {
            try {
                if (typeof source.iterator.return === "function") {
                    await source.iterator.return();
                }
            } catch {
                // The source may already be errored; destroy below still releases it.
            } finally {
                destroyNodeStream(source.stream, source.guard, reason);
            }
        }
    }

    async function cleanupRemainingParts(fromIndex: number, reason?: unknown): Promise<void> {
        for (let i = fromIndex; i < parts.length; i++) {
            const part = parts[i];
            if (part.kind !== "stream") {
                // Blobs are lazy and unopened path parts hold no file descriptor to release.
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
            } else {
                destroyNodeStream(part.stream, part.nodeGuard, reason);
            }
        }
    }

    return new ReadableStream<Uint8Array>(
        {
            async pull(controller) {
                while (true) {
                    if (cancelled) {
                        return;
                    }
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

                        const filename = part.kind === "path" ? part.filename : part.filename || "blob";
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
                            try {
                                if (part.kind === "blob") {
                                    activeSource = {
                                        kind: "web",
                                        reader: part.blob.stream().getReader(),
                                        released: false,
                                    };
                                } else if (part.kind === "stream") {
                                    if (isReadableStream(part.stream)) {
                                        activeSource = {
                                            kind: "web",
                                            reader: part.stream.getReader(),
                                            released: false,
                                        };
                                    } else {
                                        activeSource = {
                                            kind: "node",
                                            iterator: part.stream[Symbol.asyncIterator](),
                                            stream: part.stream,
                                            guard: part.nodeGuard ?? attachNodeErrorGuard(part.stream),
                                        };
                                    }
                                } else if (part.kind === "path") {
                                    const fs = await import("fs");
                                    if (cancelled) {
                                        return;
                                    }
                                    if (!fs?.createReadStream) {
                                        throw new Error("File path uploads are not supported in this environment.");
                                    }
                                    const nodeStream = fs.createReadStream(part.path) as unknown as AsyncIterableStream;
                                    const guard = attachNodeErrorGuard(nodeStream);
                                    activeSource = {
                                        kind: "node",
                                        iterator: nodeStream[Symbol.asyncIterator](),
                                        stream: nodeStream,
                                        guard,
                                    };
                                }
                            } catch (err) {
                                if (cancelled) {
                                    return;
                                }
                                await cleanupRemainingParts(partIndex + 1, err);
                                throw err;
                            }
                        }

                        if (activeSource == null) {
                            phase = "part-trailer";
                            continue;
                        }

                        let done = false;
                        let value: unknown;

                        if (activeSource.kind === "web") {
                            const source = activeSource;
                            let shouldRelease = false;
                            try {
                                const result = await source.reader.read();
                                if (cancelled) {
                                    return;
                                }
                                done = result.done;
                                value = result.value;
                                if (done) {
                                    shouldRelease = true;
                                }
                            } catch (err) {
                                shouldRelease = true;
                                if (!cancelled) {
                                    await cleanupRemainingParts(partIndex + 1, err);
                                    throw err;
                                }
                                return;
                            } finally {
                                if (shouldRelease) {
                                    releaseWebReader(source);
                                }
                            }
                            if (done) {
                                phase = "part-trailer";
                                continue;
                            }
                        } else {
                            const source = activeSource;
                            const captured = getCapturedNodeError(source.guard ?? attachNodeErrorGuard(source.stream));
                            if (captured !== null) {
                                if (activeSource === source) {
                                    activeSource = null;
                                }
                                destroyNodeStream(source.stream, source.guard);
                                await cleanupRemainingParts(partIndex + 1, captured.value);
                                throw captured.value;
                            }
                            try {
                                const result = await source.iterator.next();
                                if (cancelled) {
                                    return;
                                }
                                done = Boolean(result.done);
                                value = result.value;
                            } catch (err) {
                                if (cancelled) {
                                    return;
                                }
                                if (activeSource === source) {
                                    activeSource = null;
                                }
                                destroyNodeStream(source.stream, source.guard);
                                await cleanupRemainingParts(partIndex + 1, err);
                                throw err;
                            }
                            if (done) {
                                if (activeSource === source) {
                                    activeSource = null;
                                }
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
                cancelled = true;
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

function getFilenameFromPath(path: string): string | undefined {
    const lastForwardSlash = path.lastIndexOf("/");
    const lastBackSlash = path.lastIndexOf("\\");
    const lastSlashIndex = Math.max(lastForwardSlash, lastBackSlash);
    return lastSlashIndex >= 0 ? path.substring(lastSlashIndex + 1) : path;
}

function isPathUploadable(value: unknown): value is PathUploadable {
    return (
        typeof value === "object" &&
        value != null &&
        "path" in value &&
        typeof (value as { path?: unknown }).path === "string" &&
        !isReadableStream(value) &&
        !isStreamLike(value)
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
