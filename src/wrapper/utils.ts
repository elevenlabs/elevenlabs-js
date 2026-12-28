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
    const reader = stream.getReader();
    let finished = false;

    const finish = async (): Promise<void> => {
        if (finished) {
            return;
        }
        finished = true;
        await reader.cancel().catch(() => {});
        reader.releaseLock();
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
                const { done, value } = await reader.read();
                if (done) {
                    finished = true;
                    reader.releaseLock();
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
