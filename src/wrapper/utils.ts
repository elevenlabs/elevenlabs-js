export function isNode(): boolean {
    return (
        typeof process !== "undefined" &&
        process.versions != null &&
        process.versions.node != null &&
        process.release?.name === "node"
    );
}

/**
 * Pipes audio into a player's stdin, rejecting only when the audio source fails.
 * Player failures (such as EPIPE once the player has exited) are left to the child process
 * "error" and "close" events, which carry a more useful message.
 */
export async function pipeAudio(audio: AsyncIterable<Uint8Array>, stdin: NodeJS.WritableStream): Promise<void> {
    const { Readable } = await import("node:stream");
    const { pipeline } = await import("node:stream/promises");

    let sourceFailure: { error: unknown } | undefined;
    const iterator = audio[Symbol.asyncIterator]();
    // No `throw` method, so Readable.from() won't inject stdin errors back into the source on teardown.
    const source: AsyncIterableIterator<Uint8Array> = {
        [Symbol.asyncIterator]() {
            return this;
        },
        async next() {
            try {
                return await iterator.next();
            } catch (error) {
                sourceFailure = { error };
                throw error;
            }
        },
        async return() {
            await iterator.return?.();
            return { done: true, value: undefined };
        },
    };

    try {
        await pipeline(Readable.from(source), stdin);
    } catch {
        if (sourceFailure) {
            throw sourceFailure.error;
        }
    }
}

export function toAsyncIterable(
    stream: ReadableStream<Uint8Array>,
): AsyncIterableIterator<Uint8Array<ArrayBufferLike>> {
    let reader: ReadableStreamDefaultReader<Uint8Array> | undefined;
    let finished = false;

    // Lock the stream lazily on the first read so constructing the iterator cannot throw
    // (for example when the stream is already locked).
    const getReader = (): ReadableStreamDefaultReader<Uint8Array> => {
        if (!reader) {
            reader = stream.getReader();
        }
        return reader;
    };

    const finish = async (): Promise<void> => {
        if (finished) {
            return;
        }
        finished = true;
        const activeReader = reader;
        if (!activeReader) {
            // Never locked the stream (reader is acquired lazily), so cancel the source directly.
            await stream.cancel().catch(() => {});
            return;
        }
        await activeReader.cancel().catch(() => {});
        activeReader.releaseLock();
    };

    return {
        [Symbol.asyncIterator]() {
            return this;
        },
        async next() {
            if (finished) {
                return { done: true, value: undefined };
            }
            try {
                const activeReader = getReader();
                const { done, value } = await activeReader.read();
                if (done) {
                    finished = true;
                    activeReader.releaseLock();
                    return { done: true, value: undefined };
                }
                return { done: false, value };
            } catch (error) {
                await finish();
                throw error;
            }
        },
        async return() {
            await finish();
            return { done: true, value: undefined };
        },
    };
}
