import { EventEmitter } from "node:events";
import { afterEach, beforeEach, describe, expect, it, jest } from "@jest/globals";

/**
 * URL streaming spawns ffmpeg and pipes its output into the socket. These tests
 * replace both with fakes so they can drive the cases that used to go wrong:
 * the socket closing while ffmpeg is still running (#521), and ffmpeg failing
 * after it was spawned (#506).
 */

class FakeFfmpeg extends EventEmitter {
    stdout = new EventEmitter();
    stderr = new EventEmitter();
    killed = false;
    exited = false;

    kill(): boolean {
        if (this.killed || this.exited) {
            return false;
        }
        this.killed = true;
        // A real child process reports this asynchronously, outside any caller's try/catch.
        setImmediate(() => this.exit(null, "SIGTERM"));
        return true;
    }

    /** Ends stdout and emits "close", the way Node does when the process exits. */
    exit(code: number | null, signal: NodeJS.Signals | null = null): void {
        this.exited = true;
        this.stdout.emit("end");
        this.emit("close", code, signal);
    }
}

let ffmpeg: FakeFfmpeg;
let spawnArgs: string[] = [];

jest.mock("node:child_process", () => ({
    __esModule: true,
    execSync: () => "/usr/bin/ffmpeg",
    spawn: (_command: string, args: string[]) => {
        spawnArgs = args;
        return ffmpeg;
    },
}));

type Listener = (...args: unknown[]) => void;

class FakeSocket {
    static OPEN = 1;
    static CLOSED = 3;
    readyState = 0;
    sent: Array<Record<string, unknown>> = [];
    listeners: Record<string, Listener[]> = {};

    on(event: string, listener: Listener): void {
        this.listeners[event] = [...(this.listeners[event] ?? []), listener];
    }

    emit(event: string, ...args: unknown[]): void {
        for (const listener of this.listeners[event] ?? []) {
            listener(...args);
        }
    }

    send(data: string): void {
        this.sent.push(JSON.parse(data));
    }

    open(): void {
        this.readyState = FakeSocket.OPEN;
        this.emit("open");
    }

    close(): void {
        if (this.readyState === FakeSocket.CLOSED) {
            return;
        }
        this.readyState = FakeSocket.CLOSED;
        this.emit("close");
    }

    get commits(): Array<Record<string, unknown>> {
        return this.sent.filter((message) => message.commit === true);
    }

    get audioChunks(): Array<Record<string, unknown>> {
        return this.sent.filter((message) => message.commit === false);
    }
}

let socket: FakeSocket;

jest.mock("ws", () => ({
    __esModule: true,
    default: class extends EventEmitter {
        static OPEN = 1;
        constructor() {
            super();
            // biome-ignore lint/correctness/noConstructorReturn: hand the test's fake to the SDK
            return socket as unknown as EventEmitter;
        }
    },
}));

import { type RealtimeConnection, RealtimeEvents } from "../../src/wrapper/realtime/connection";
import { CommitStrategy, ScribeRealtime } from "../../src/wrapper/realtime/scribe";

const flush = () => new Promise((resolve) => setImmediate(resolve));

/** Connects with a URL, opens the socket and waits until ffmpeg has been spawned. */
async function startStreaming(commitStrategy?: CommitStrategy): Promise<{
    connection: RealtimeConnection;
    errors: unknown[];
    closes: number;
}> {
    const scribe = new ScribeRealtime({ apiKey: "test_api_key" });
    const connection = await scribe.connect({
        modelId: "scribe_v2_realtime",
        url: "http://127.0.0.1/audio.mp3",
        ...(commitStrategy ? { commitStrategy } : {}),
    });
    const state = { connection, errors: [] as unknown[], closes: 0 };
    connection.on(RealtimeEvents.ERROR, (error) => state.errors.push(error));
    connection.on(RealtimeEvents.CLOSE, () => {
        state.closes++;
    });

    socket.open();
    // streamFromUrl awaits the ffmpeg check and a dynamic import before spawning.
    for (let i = 0; i < 5 && ffmpeg.listenerCount("close") === 0; i++) {
        await flush();
    }
    expect(ffmpeg.listenerCount("close")).toBeGreaterThan(0);
    return state;
}

describe("ScribeRealtime URL streaming", () => {
    let uncaught: unknown[];
    const onUncaught = (error: unknown) => {
        uncaught.push(error);
    };

    beforeEach(() => {
        ffmpeg = new FakeFfmpeg();
        spawnArgs = [];
        socket = new FakeSocket();
        uncaught = [];
        process.on("uncaughtException", onUncaught);
        jest.spyOn(console, "error").mockImplementation(() => {});
        jest.spyOn(console, "log").mockImplementation(() => {});
    });

    afterEach(() => {
        process.off("uncaughtException", onUncaught);
        jest.restoreAllMocks();
    });

    describe("when the stream finishes normally", () => {
        it("sends the audio, commits once and closes with the manual strategy", async () => {
            const state = await startStreaming();

            ffmpeg.stdout.emit("data", Buffer.from("abc"));
            ffmpeg.exit(0);
            await flush();

            expect(socket.audioChunks).toHaveLength(1);
            expect(socket.commits).toHaveLength(1);
            expect(socket.sent.at(-1)?.commit).toBe(true);
            expect(state.errors).toEqual([]);
            expect(state.closes).toBe(1);
        });

        it("closes without committing with the VAD strategy", async () => {
            const state = await startStreaming(CommitStrategy.VAD);

            ffmpeg.stdout.emit("data", Buffer.from("abc"));
            ffmpeg.exit(0);
            await flush();

            expect(socket.commits).toEqual([]);
            expect(state.errors).toEqual([]);
            expect(state.closes).toBe(1);
        });
    });

    describe("when the connection closes while ffmpeg is still running (#521)", () => {
        it("ends quietly when the caller closes it", async () => {
            const state = await startStreaming();
            ffmpeg.stdout.emit("data", Buffer.from("abc"));

            state.connection.close();
            await flush();
            await flush();

            expect(uncaught).toEqual([]);
            expect(ffmpeg.killed).toBe(true);
            expect(socket.commits).toEqual([]);
            expect(state.errors).toEqual([]);
            expect(state.closes).toBe(1);
        });

        it("ends quietly when the server closes it", async () => {
            const state = await startStreaming();
            ffmpeg.stdout.emit("data", Buffer.from("abc"));

            socket.close();
            await flush();
            await flush();

            expect(uncaught).toEqual([]);
            expect(ffmpeg.killed).toBe(true);
            expect(socket.commits).toEqual([]);
            expect(state.errors).toEqual([]);
            expect(state.closes).toBe(1);
        });

        it("drops audio that ffmpeg emits after the socket closed", async () => {
            await startStreaming();
            socket.close();

            expect(() => ffmpeg.stdout.emit("data", Buffer.from("late"))).not.toThrow();
            expect(socket.audioChunks).toEqual([]);
        });

        it("ends quietly with the VAD strategy too, even when a chunk arrives late", async () => {
            const state = await startStreaming(CommitStrategy.VAD);

            state.connection.close();
            ffmpeg.stdout.emit("data", Buffer.from("late"));
            await flush();
            await flush();

            expect(uncaught).toEqual([]);
            expect(state.errors).toEqual([]);
        });
    });

    describe("when ffmpeg fails after it was spawned (#506)", () => {
        it("reports a nonzero exit as an error event, with ffmpeg's message, and sends no commit", async () => {
            const state = await startStreaming();

            ffmpeg.stderr.emit("data", Buffer.from("Error opening input file http://127.0.0.1/audio.mp3.\n"));
            ffmpeg.exit(1);
            await flush();

            expect(state.errors).toHaveLength(1);
            const error = state.errors[0] as Error;
            expect(error).toBeInstanceOf(Error);
            expect(error.message).toContain("ffmpeg exited with code 1");
            expect(error.message).toContain("Error opening input file");
            expect(socket.commits).toEqual([]);
            expect(state.closes).toBe(1);
        });

        it("starts ffmpeg without its version banner, so the error is not padded with it", async () => {
            await startStreaming();

            expect(spawnArgs[0]).toBe("-hide_banner");
        });

        it("reports ffmpeg being killed by someone else as an error event", async () => {
            const state = await startStreaming();

            ffmpeg.exit(null, "SIGKILL");
            await flush();

            expect(state.errors).toHaveLength(1);
            expect((state.errors[0] as Error).message).toContain("terminated by SIGKILL");
            expect(socket.commits).toEqual([]);
        });

        it("reports a child process error once, even when a close event follows it", async () => {
            const state = await startStreaming();

            ffmpeg.emit("error", new Error("spawn ffmpeg EACCES"));
            ffmpeg.exit(-13);
            await flush();
            await flush();

            expect(state.errors).toHaveLength(1);
            expect((state.errors[0] as Error).message).toContain("spawn ffmpeg EACCES");
            expect(socket.commits).toEqual([]);
            expect(state.closes).toBe(1);
            expect(uncaught).toEqual([]);
        });

        it("does not crash when no error listener is attached", async () => {
            const scribe = new ScribeRealtime({ apiKey: "test_api_key" });
            await scribe.connect({ modelId: "scribe_v2_realtime", url: "http://127.0.0.1/audio.mp3" });
            socket.open();
            for (let i = 0; i < 5 && ffmpeg.listenerCount("close") === 0; i++) {
                await flush();
            }

            expect(() => ffmpeg.exit(1)).not.toThrow();
            await flush();

            expect(uncaught).toEqual([]);
            expect(socket.commits).toEqual([]);
        });
    });
});
