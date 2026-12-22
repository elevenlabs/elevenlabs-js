import { afterEach, describe, expect, it, jest } from "@jest/globals";

type Listener = (...args: unknown[]) => void;

const mockSockets: MockSocket[] = [];

class MockSocket {
    static CONNECTING = 0;
    static OPEN = 1;
    static CLOSING = 2;
    static CLOSED = 3;
    readyState = MockSocket.CONNECTING;
    sent: Array<Record<string, unknown>> = [];
    /** Leave the socket CLOSING on close(), as ws does until the server answers the close. */
    deferClose = false;
    private listeners: Record<string, Listener[]> = {};

    constructor(
        public url = "",
        public options: { headers?: Record<string, string> } = {},
    ) {
        mockSockets.push(this);
    }

    on(event: string, listener: Listener): void {
        this.listeners[event] = [...(this.listeners[event] ?? []), listener];
    }

    emit(event: string, ...args: unknown[]): void {
        const listeners = this.listeners[event] ?? [];
        // Like an EventEmitter, an error nobody listens for is thrown.
        if (event === "error" && listeners.length === 0) {
            throw args[0];
        }
        for (const listener of listeners) {
            listener(...args);
        }
    }

    open(): void {
        if (this.readyState !== MockSocket.CONNECTING) {
            return;
        }
        this.readyState = MockSocket.OPEN;
        this.emit("open");
    }

    deliver(message: object): void {
        this.emit("message", Buffer.from(JSON.stringify(message)));
    }

    send(data: string): void {
        this.sent.push(JSON.parse(data));
    }

    /** The connection going away with `code` and `reason`; 1006 with no reason is a network drop. */
    drop(code = 1006, reason = ""): void {
        if (this.readyState === MockSocket.CLOSED) {
            return;
        }
        this.readyState = MockSocket.CLOSED;
        this.emit("close", code, Buffer.from(reason));
    }

    close(): void {
        this.abortHandshake();
        if (this.deferClose && this.readyState === MockSocket.OPEN) {
            this.readyState = MockSocket.CLOSING;
            return;
        }
        this.drop(1000);
    }

    terminate(): void {
        this.abortHandshake();
        this.drop(1006);
    }

    /** ws reports closing a socket that never opened as an error. */
    private abortHandshake(): void {
        if (this.readyState === MockSocket.CONNECTING) {
            this.emit("error", new Error("WebSocket was closed before the connection was established"));
        }
    }
}

jest.mock("ws", () => ({ __esModule: true, default: MockSocket }));

const mockFfmpeg: Array<{ stdout: import("node:stream").PassThrough }> = [];
jest.mock("node:child_process", () => {
    const { PassThrough } = jest.requireActual<typeof import("node:stream")>("node:stream");
    const { EventEmitter } = jest.requireActual<typeof import("node:events")>("node:events");
    return {
        __esModule: true,
        execSync: () => Buffer.alloc(0),
        spawn: () => {
            const process = Object.assign(new EventEmitter(), {
                stdout: new PassThrough(),
                stderr: new PassThrough(),
                kill: () => true,
            });
            mockFfmpeg.push(process);
            return process;
        },
    };
});

import { RealtimeConnection, RealtimeEvents } from "../../src/wrapper/realtime/connection";
import { AudioFormat, CommitStrategy, ScribeRealtime } from "../../src/wrapper/realtime/scribe";
import {
    DEFAULT_SESSION_RESUME_TIMING,
    reconnectDelayMs,
    SentAudioBuffer,
    type SessionResumeTiming,
} from "../../src/wrapper/realtime/sessionResume";

const RATE = 16000;
const connections: RealtimeConnection[] = [];

afterEach(() => {
    for (const connection of connections.splice(0)) {
        connection.close();
    }
    mockSockets.length = 0;
});
const WATCHED = [
    RealtimeEvents.SESSION_STARTED,
    RealtimeEvents.SESSION_RESUMED,
    RealtimeEvents.SESSION_STATE_RESET,
    RealtimeEvents.RECONNECTING,
    RealtimeEvents.COMMITTED_TRANSCRIPT,
    RealtimeEvents.DIARIZED_TRANSCRIPT,
    RealtimeEvents.ERROR,
    RealtimeEvents.CLOSE,
];

/** PCM16 whose every sample holds its own index on the session timeline (mod 2^15), so resent audio shows where it starts. */
function pcm(fromSample: number, seconds: number): string {
    const count = Math.round(seconds * RATE);
    const audio = Buffer.alloc(count * 2);
    for (let i = 0; i < count; i++) {
        audio.writeInt16LE((fromSample + i) % 32768, i * 2);
    }
    return audio.toString("base64");
}

function samplesOf(chunks: Array<Record<string, unknown>>): Buffer {
    return Buffer.concat(chunks.map((chunk) => Buffer.from(chunk.audio_base_64 as string, "base64")));
}

async function until(check: () => boolean, timeoutMs = 2000): Promise<void> {
    const deadline = Date.now() + timeoutMs;
    while (!check()) {
        if (Date.now() > deadline) {
            throw new Error(`timed out waiting for ${check.toString()}`);
        }
        await new Promise((resolve) => setTimeout(resolve, 2));
    }
}

function setup(
    options: {
        timing?: Partial<SessionResumeTiming>;
        maxBufferedSeconds?: number;
        refuse?: boolean;
        /** Resolved before each socket is created, like refreshed auth headers. */
        beforeOpen?: () => Promise<void>;
        /** HTTP status every reconnect handshake is refused with. */
        refuseWith?: number;
        diarize?: boolean;
    } = {},
) {
    mockSockets.length = 0;
    const reconnectHeaders: Array<Record<string, string>> = [];
    const connection = new RealtimeConnection(RATE);
    connections.push(connection);
    connection.enableSessionResume({
        bytesPerSample: 2,
        diarize: options.diarize,
        maxBufferedSeconds: options.maxBufferedSeconds,
        timing: { initialDelayMs: 1, maxDelayMs: 1, greetingTimeoutMs: 100, replaySpeed: Infinity, ...options.timing },
        openSocket: async (headers) => {
            reconnectHeaders.push(headers);
            await options.beforeOpen?.();
            if (options.refuse) {
                throw new Error("connect ECONNREFUSED");
            }
            const socket = new MockSocket();
            setImmediate(() => {
                if (options.refuseWith === undefined) {
                    socket.open();
                    return;
                }
                socket.emit("error", new Error(`Unexpected server response: ${options.refuseWith}`));
                socket.drop(1006);
            });
            return socket as never;
        },
    });
    const first = new MockSocket();
    first.open();
    connection.setWebSocket(first as never);

    const events: Array<[RealtimeEvents, unknown]> = [];
    for (const event of WATCHED) {
        connection.on(event, (data) => events.push([event, data]));
    }
    const of = (event: RealtimeEvents) => events.filter(([name]) => name === event).map(([, data]) => data);
    const commits = () => of(RealtimeEvents.COMMITTED_TRANSCRIPT) as Array<{ segment_index?: number; text: string }>;
    const audioSent = (socket: MockSocket) => socket.sent.filter((m) => m.message_type === "input_audio_chunk");
    /** The socket the next reconnect opens, once it is open. */
    const nextSocket = async () => {
        const count = mockSockets.length;
        await until(() => mockSockets.length > count && mockSockets[count].readyState === MockSocket.OPEN);
        return mockSockets[count];
    };
    return { connection, first, events, of, commits, audioSent, nextSocket, reconnectHeaders };
}

const started = (sessionId: string, token?: string) => ({
    message_type: "session_started",
    session_id: sessionId,
    config: {},
    ...(token ? { resume_token: token } : {}),
});
const committed = (index: number, text: string) => ({
    message_type: "committed_transcript",
    text,
    segment_index: index,
});
const diarized = (index: number, text: string) => ({
    message_type: "diarized_transcript",
    segment_index: index,
    text,
    words: [],
});
const resumed = (position: number, token: string, last: { segment_index: number; text: string } | null) => ({
    message_type: "session_resumed",
    session_id: "s1",
    resume_token: token,
    audio_position_seconds: position,
    last_committed_transcript: last,
    config: {},
});

/** Three one-second segments, each committed, on a resumable session `s1`. */
function streamThreeSegments(t: ReturnType<typeof setup>): void {
    t.first.deliver(started("s1", "token-1"));
    for (let segment = 0; segment < 3; segment++) {
        t.connection.send({ audioBase64: pcm(segment * RATE, 1) });
        t.connection.commit();
    }
}

const FOLLOW_UP_EVENTS = [
    RealtimeEvents.COMMITTED_TRANSCRIPT_WITH_TIMESTAMPS,
    RealtimeEvents.COMMITTED_TRANSCRIPT_ENTITIES,
    RealtimeEvents.EDITED_TRANSCRIPT,
    RealtimeEvents.REDACTED_TRANSCRIPT,
];

/** The messages the server sends some time after a commit, which carry its text but no segment_index. */
const followUps = (text: string): Array<Record<string, unknown>> => [
    { message_type: "committed_transcript_with_timestamps", text, words: [] },
    { message_type: "committed_transcript_entities", text, entities: [] },
    { message_type: "edited_transcript", text, edited_text: text.toUpperCase() },
    { message_type: "redacted_transcript", text, redacted_text: text },
];

function watchFollowUps(t: ReturnType<typeof setup>): Array<[string, string]> {
    const seen: Array<[string, string]> = [];
    for (const event of FOLLOW_UP_EVENTS) {
        t.connection.on(event, (data) => seen.push([event, (data as { text: string }).text]));
    }
    return seen;
}

const taggedFollowUps = (text: string, tag: number) => followUps(text).map((message) => ({ ...message, tag }));

const eachFollowUp = (text: string) => FOLLOW_UP_EVENTS.map((event) => [event, text]);

describe("RealtimeConnection session resume", () => {
    it("resumes a dropped session and resends audio from where the server continues", async () => {
        const t = setup();
        streamThreeSegments(t);
        t.first.deliver(committed(0, "zero"));
        t.first.deliver(committed(1, "one"));

        t.first.emit("error", new Error("read ECONNRESET"));
        t.first.drop();
        // Audio the caller keeps sending while the connection is down is held, not thrown.
        t.connection.send({ audioBase64: pcm(3 * RATE, 0.5) });

        const second = await t.nextSocket();
        expect(t.reconnectHeaders[0]).toEqual({
            "xi-session-id": "s1",
            "xi-resume-token": "token-1",
            "xi-resume-last-segment-index": "1",
        });
        expect(second.sent).toEqual([]);

        second.deliver(resumed(2.0, "token-2", { segment_index: 1, text: "one" }));

        const replay = t.audioSent(second);
        expect(replay.map((m) => m.commit)).toEqual([true, false]);
        expect(Buffer.from(replay[0].audio_base_64 as string, "base64").length).toBe(RATE * 2);
        const resent = samplesOf(replay);
        expect(resent.length).toBe(1.5 * RATE * 2);
        expect(resent.readInt16LE(0)).toBe((2 * RATE) % 32768);
        expect(replay.every((m) => m.previous_text === undefined)).toBe(true);

        second.deliver(committed(2, "two"));
        second.deliver(committed(1, "one"));

        expect(t.commits().map((c) => c.segment_index)).toEqual([0, 1, 2]);
        expect(t.of(RealtimeEvents.SESSION_RESUMED)).toHaveLength(1);
        expect(t.of(RealtimeEvents.RECONNECTING)).toEqual([
            { session_id: "s1", attempt: 1, delay_ms: expect.any(Number), code: 1006, reason: "" },
        ]);
        expect(t.of(RealtimeEvents.ERROR)).toEqual([]);
        expect(t.of(RealtimeEvents.CLOSE)).toEqual([]);

        // Live audio follows the replay on the new socket.
        t.connection.send({ audioBase64: pcm(3.5 * RATE, 0.1) });
        expect(t.audioSent(second)).toHaveLength(3);

        // The next drop resumes with the rotated token and the latest commit received.
        second.drop();
        await t.nextSocket();
        expect(t.reconnectHeaders[1]).toEqual({
            "xi-session-id": "s1",
            "xi-resume-token": "token-2",
            "xi-resume-last-segment-index": "2",
        });
    });

    it("resends a commit the client missed, cut at the exact sample, and delivers it once", async () => {
        const t = setup();
        streamThreeSegments(t);
        t.first.deliver(committed(0, "zero"));
        t.first.drop();

        const second = await t.nextSocket();
        expect(t.reconnectHeaders[0]["xi-resume-last-segment-index"]).toBe("0");

        const position = 1.0000625;
        second.deliver(resumed(position, "token-2", { segment_index: 0, text: "zero" }));

        const replay = t.audioSent(second);
        expect(replay.map((m) => m.commit)).toEqual([true, true]);
        const resent = samplesOf(replay);
        const firstResentSample = Math.round(position * RATE);
        expect(resent.readInt16LE(0)).toBe(firstResentSample % 32768);
        expect(resent.length).toBe((3 * RATE - firstResentSample) * 2);

        second.deliver(committed(1, "one"));
        second.deliver(committed(2, "two"));
        expect(t.commits().map((c) => [c.segment_index, c.text])).toEqual([
            [0, "zero"],
            [1, "one"],
            [2, "two"],
        ]);
    });

    it("delivers the server's last commit when the client never received it", async () => {
        const t = setup();
        streamThreeSegments(t);
        t.first.drop();

        const second = await t.nextSocket();
        expect(t.reconnectHeaders[0]["xi-resume-last-segment-index"]).toBe("-1");
        second.deliver(resumed(1.0, "token-2", { segment_index: 0, text: "zero" }));

        expect(t.commits()).toEqual([{ message_type: "committed_transcript", text: "zero", segment_index: 0 }]);
    });

    it("drops a duplicate commit together with the messages that belong to it", async () => {
        const t = setup();
        streamThreeSegments(t);
        t.first.deliver(committed(0, "zero"));
        t.first.deliver({ message_type: "diarized_transcript", segment_index: 0, text: "zero", words: [] });
        t.first.drop();
        const second = await t.nextSocket();
        second.deliver(resumed(0, "token-2", null));

        second.deliver(committed(0, "zero"));
        second.deliver({ message_type: "diarized_transcript", segment_index: 0, text: "zero", words: [] });
        second.deliver(committed(1, "one"));
        second.deliver({ message_type: "diarized_transcript", segment_index: 1, text: "one", words: [] });

        expect(t.commits().map((c) => c.segment_index)).toEqual([0, 1]);
        expect(t.of(RealtimeEvents.DIARIZED_TRANSCRIPT)).toHaveLength(2);
    });

    it("with diarize, resumes after the last diarized commit so a commit's speakers are not lost", async () => {
        const t = setup({ diarize: true });
        streamThreeSegments(t);
        t.first.deliver(committed(0, "zero"));
        t.first.deliver(diarized(0, "zero"));
        t.first.deliver(committed(1, "one"));
        t.first.drop();

        const second = await t.nextSocket();
        expect(t.reconnectHeaders[0]["xi-resume-last-segment-index"]).toBe("0");
        second.deliver(resumed(1.0, "token-2", { segment_index: 0, text: "zero" }));

        const replay = t.audioSent(second);
        expect(replay.map((m) => m.commit)).toEqual([true, true]);
        const resent = samplesOf(replay);
        expect(resent.readInt16LE(0)).toBe(RATE % 32768);
        expect(resent.length).toBe(2 * RATE * 2);

        // The second pass over commit 1's audio can decode it differently.
        second.deliver(committed(1, "one again"));
        second.deliver(diarized(1, "one again"));
        second.deliver(committed(2, "two"));
        second.deliver(diarized(2, "two"));

        expect(t.commits().map((c) => [c.segment_index, c.text])).toEqual([
            [0, "zero"],
            [1, "one"],
            [2, "two"],
        ]);
        expect(
            (t.of(RealtimeEvents.DIARIZED_TRANSCRIPT) as Array<{ segment_index: number; text: string }>).map((d) => [
                d.segment_index,
                d.text,
            ]),
        ).toEqual([
            [0, "zero"],
            [1, "one again"],
            [2, "two"],
        ]);

        second.drop();
        await t.nextSocket();
        expect(t.reconnectHeaders[1]["xi-resume-last-segment-index"]).toBe("2");
    });

    it("with diarize, keeps a commit's audio until its diarized_transcript arrives", async () => {
        let now = 0;
        const clock = jest.spyOn(Date, "now").mockImplementation(() => now);
        try {
            const stream = (t: ReturnType<typeof setup>) => {
                t.first.deliver(started("s1", "token-1"));
                for (let second = 0; second < 70; second++) {
                    now = second * 1000;
                    t.connection.send({ audioBase64: pcm(second * RATE, 1) });
                }
                now = 70_000;
            };

            const waiting = setup({ diarize: true });
            stream(waiting);
            waiting.first.deliver(committed(0, "zero"));
            waiting.first.drop();
            const resumedSocket = await waiting.nextSocket();
            expect(waiting.reconnectHeaders[0]["xi-resume-last-segment-index"]).toBe("-1");
            resumedSocket.deliver(resumed(0, "token-2", null));
            expect(samplesOf(waiting.audioSent(resumedSocket)).length).toBe(70 * RATE * 2);
            expect(waiting.reconnectHeaders).toHaveLength(1);

            const labelled = setup({ diarize: true });
            stream(labelled);
            labelled.first.deliver(committed(0, "zero"));
            labelled.first.deliver(diarized(0, "zero"));
            labelled.first.drop();
            const second = await labelled.nextSocket();
            expect(labelled.reconnectHeaders[0]["xi-resume-last-segment-index"]).toBe("0");
            const reopened = labelled.nextSocket();
            second.deliver(resumed(5, "token-2", { segment_index: 0, text: "zero" }));
            await reopened;
            expect(labelled.reconnectHeaders[1]).toEqual({});
        } finally {
            clock.mockRestore();
        }
    });

    it("continues as a new session after session_state_reset, keeping audio sent while disconnected", async () => {
        const t = setup();
        streamThreeSegments(t);
        t.first.deliver(committed(0, "zero"));
        t.first.deliver(committed(1, "one"));
        t.first.drop();
        t.connection.send({ audioBase64: pcm(3 * RATE, 0.25) });

        const second = await t.nextSocket();
        second.deliver({ message_type: "session_state_reset", previous_session_id: "s1", reason: "expired" });
        expect(t.audioSent(second)).toEqual([]);
        second.deliver(started("s2", "token-3"));

        expect(t.of(RealtimeEvents.SESSION_STATE_RESET)).toEqual([
            { message_type: "session_state_reset", previous_session_id: "s1", reason: "expired" },
        ]);
        expect(t.of(RealtimeEvents.SESSION_STARTED).map((s) => (s as { session_id: string }).session_id)).toEqual([
            "s1",
            "s2",
        ]);
        const carried = samplesOf(t.audioSent(second));
        expect(carried.length).toBe(0.25 * RATE * 2);
        expect(carried.readInt16LE(0)).toBe((3 * RATE) % 32768);

        // The new session numbers its commits from 0 again.
        second.deliver(committed(0, "fresh"));
        expect(t.commits().map((c) => c.text)).toEqual(["zero", "one", "fresh"]);

        second.drop();
        await t.nextSocket();
        expect(t.reconnectHeaders[1]).toEqual({
            "xi-session-id": "s2",
            "xi-resume-token": "token-3",
            "xi-resume-last-segment-index": "0",
        });
    });

    it("treats a reconnect answered by a plain session_started as a reset to an unresumable session", async () => {
        const t = setup();
        streamThreeSegments(t);
        t.first.drop();

        const second = await t.nextSocket();
        second.deliver(started("s2"));
        expect(t.of(RealtimeEvents.SESSION_STATE_RESET)).toEqual([
            { message_type: "session_state_reset", previous_session_id: "s1", reason: "not_resumed" },
        ]);

        second.drop();
        await new Promise((resolve) => setTimeout(resolve, 20));
        expect(mockSockets).toHaveLength(2);
        expect(t.of(RealtimeEvents.CLOSE)).toHaveLength(1);
    });

    it("starts a new session when the audio to resend is no longer held", async () => {
        const t = setup({ maxBufferedSeconds: 1 });
        streamThreeSegments(t);
        t.first.drop();

        const second = await t.nextSocket();
        const reopened = t.nextSocket();
        second.deliver(resumed(0.5, "token-2", null));
        const third = await reopened;

        expect(second.readyState).toBe(MockSocket.CLOSED);
        expect(t.reconnectHeaders[1]).toEqual({});
        third.deliver(started("s2", "token-3"));
        expect(t.of(RealtimeEvents.SESSION_RESUMED)).toEqual([]);
        expect(t.of(RealtimeEvents.SESSION_STATE_RESET)).toEqual([
            { message_type: "session_state_reset", previous_session_id: "s1", reason: "audio_unavailable" },
        ]);
        expect(t.of(RealtimeEvents.CLOSE)).toEqual([]);
    });

    it("gives up after the configured attempts and closes once, with the reason", async () => {
        const t = setup({ timing: { maxAttempts: 3, greetingTimeoutMs: 5 } });
        streamThreeSegments(t);
        t.first.drop();

        await until(() => t.of(RealtimeEvents.CLOSE).length > 0);

        expect(t.of(RealtimeEvents.RECONNECTING).map((e) => (e as { attempt: number }).attempt)).toEqual([1, 2, 3]);
        expect(mockSockets).toHaveLength(4);
        const errors = t.of(RealtimeEvents.ERROR) as Error[];
        expect(errors).toHaveLength(1);
        expect(errors[0].message).toContain("Could not resume realtime session s1 after 3 attempts");
        expect(t.of(RealtimeEvents.CLOSE)).toHaveLength(1);
        expect(() => t.connection.send({ audioBase64: pcm(0, 0.1) })).toThrow("WebSocket is not connected");
    });

    it("gives up once the resume window has passed", async () => {
        const t = setup({ refuse: true, timing: { initialDelayMs: 30, maxDelayMs: 30, windowMs: 40 } });
        streamThreeSegments(t);
        t.first.drop();

        await until(() => t.of(RealtimeEvents.CLOSE).length > 0);

        expect(t.reconnectHeaders.length).toBeLessThanOrEqual(2);
        expect((t.of(RealtimeEvents.ERROR)[0] as Error).message).toContain("ECONNREFUSED");
    });

    it("closes as before when the session has no resume token", async () => {
        const t = setup();
        t.first.deliver(started("s1"));
        t.connection.send({ audioBase64: pcm(0, 0.1) });
        t.first.drop();

        await new Promise((resolve) => setTimeout(resolve, 20));
        expect(t.reconnectHeaders).toEqual([]);
        expect(t.of(RealtimeEvents.RECONNECTING)).toEqual([]);
        expect(t.of(RealtimeEvents.CLOSE)).toHaveLength(1);
        expect(() => t.connection.send({ audioBase64: pcm(0, 0.1) })).toThrow("WebSocket is not connected");
    });

    it.each([
        ["the server closes with a reason", (s: MockSocket) => s.drop(1011, "session_resumed_elsewhere")],
        ["the server closes normally", (s: MockSocket) => s.drop(1000)],
        ["the close code is not one of a dropped connection", (s: MockSocket) => s.drop(1002)],
        [
            "an error message precedes the drop",
            (s: MockSocket) => {
                s.deliver({ message_type: "session_time_limit_exceeded", error: "limit" });
                s.drop();
            },
        ],
    ])("does not reconnect when %s", async (_name, end) => {
        const t = setup();
        streamThreeSegments(t);
        end(t.first);

        await new Promise((resolve) => setTimeout(resolve, 20));
        expect(t.reconnectHeaders).toEqual([]);
        expect(t.of(RealtimeEvents.CLOSE)).toHaveLength(1);
    });

    it("keeps the session timeline intact across repeated resumes", async () => {
        const t = setup();
        streamThreeSegments(t);
        t.first.deliver(committed(0, "zero"));
        t.first.deliver(committed(1, "one"));
        t.first.drop();
        const second = await t.nextSocket();
        second.deliver(resumed(2.0, "token-2", { segment_index: 1, text: "one" }));
        second.deliver(committed(2, "two"));
        t.connection.send({ audioBase64: pcm(3 * RATE, 0.5) });

        second.drop();
        const third = await t.nextSocket();
        third.deliver(resumed(3.0, "token-3", { segment_index: 2, text: "two" }));

        const replay = t.audioSent(third);
        expect(replay.map((m) => m.commit)).toEqual([false]);
        const resent = samplesOf(replay);
        expect(resent.length).toBe(0.5 * RATE * 2);
        expect(resent.readInt16LE(0)).toBe((3 * RATE) % 32768);
    });

    it("keeps retrying when a reset is never followed by session_started", async () => {
        const t = setup({ timing: { greetingTimeoutMs: 20 } });
        streamThreeSegments(t);
        t.first.drop();
        const second = await t.nextSocket();
        const retried = t.nextSocket();
        second.deliver({ message_type: "session_state_reset", previous_session_id: "s1", reason: "expired" });

        await retried;
        expect(t.of(RealtimeEvents.RECONNECTING).map((e) => (e as { attempt: number }).attempt)).toEqual([1, 2]);
    });

    it("discards a socket that finishes opening after the caller closed", async () => {
        let release: () => void = () => {};
        const gate = new Promise<void>((resolve) => {
            release = resolve;
        });
        const t = setup({ beforeOpen: () => gate });
        const unhandled: unknown[] = [];
        const onUnhandled = (reason: unknown) => unhandled.push(reason);
        process.on("unhandledRejection", onUnhandled);
        try {
            streamThreeSegments(t);
            t.first.drop();
            await until(() => t.reconnectHeaders.length === 1);

            t.connection.close();
            release();
            await until(() => mockSockets.length === 2);
            await new Promise((resolve) => setTimeout(resolve, 20));

            expect(mockSockets[1].readyState).toBe(MockSocket.CLOSED);
            expect(unhandled).toEqual([]);
            expect(t.of(RealtimeEvents.CLOSE)).toHaveLength(1);
        } finally {
            process.off("unhandledRejection", onUnhandled);
        }
    });

    it("carries audio held while the socket was already closing into a reset session", async () => {
        const t = setup();
        t.first.deliver(started("s1", "token-1"));
        t.connection.send({ audioBase64: pcm(0, 1) });
        t.first.readyState = MockSocket.CLOSING;
        t.connection.send({ audioBase64: pcm(RATE, 0.25) });
        t.first.drop();
        t.connection.send({ audioBase64: pcm(1.25 * RATE, 0.25) });

        const second = await t.nextSocket();
        second.deliver({ message_type: "session_state_reset", previous_session_id: "s1", reason: "expired" });
        second.deliver(started("s2", "token-2"));

        const carried = samplesOf(t.audioSent(second));
        expect(carried.length).toBe(0.5 * RATE * 2);
        expect(carried.readInt16LE(0)).toBe(RATE % 32768);
    });

    it("keeps starting a new session on retry once the audio to resend is gone", async () => {
        const t = setup({ maxBufferedSeconds: 1 });
        streamThreeSegments(t);
        t.first.drop();
        const second = await t.nextSocket();
        const reopened = t.nextSocket();
        second.deliver(resumed(0.5, "token-2", null));
        const third = await reopened;

        third.drop();
        await t.nextSocket();
        expect(t.reconnectHeaders.slice(1)).toEqual([{}, {}]);
    });

    it("delivers a diarization result the client never received, even after a duplicate commit", async () => {
        const t = setup();
        streamThreeSegments(t);
        t.first.deliver(committed(0, "zero"));
        t.first.drop();
        const second = await t.nextSocket();
        second.deliver(resumed(0, "token-2", null));

        const timestamps = { message_type: "committed_transcript_with_timestamps", text: "zero", words: [] };
        const withTimestamps: unknown[] = [];
        t.connection.on(RealtimeEvents.COMMITTED_TRANSCRIPT_WITH_TIMESTAMPS, (data) => withTimestamps.push(data));
        second.deliver(committed(0, "zero"));
        second.deliver(timestamps);
        second.deliver({ message_type: "diarized_transcript", segment_index: 0, text: "zero", words: [] });
        second.deliver(committed(0, "zero"));
        second.deliver(timestamps);

        expect(t.commits()).toHaveLength(1);
        expect(withTimestamps).toHaveLength(1);
        expect(t.of(RealtimeEvents.DIARIZED_TRANSCRIPT)).toHaveLength(1);
    });

    it("still reconnects after a server error the session recovered from", async () => {
        const t = setup();
        streamThreeSegments(t);
        t.first.deliver({ message_type: "input_error", error: "could not decode audio chunk" });
        t.first.deliver(committed(0, "zero"));
        t.first.drop();

        await t.nextSocket();
        expect(t.reconnectHeaders).toHaveLength(1);
    });

    it("reconnects when the last message before the drop was an input_error", async () => {
        const t = setup();
        streamThreeSegments(t);
        t.first.deliver(committed(0, "zero"));
        t.first.deliver({ message_type: "input_error", error: "Invalid message" });
        t.first.drop();

        await t.nextSocket();
        expect(t.reconnectHeaders).toHaveLength(1);
    });

    it("does not resume after a fatal server error, even without a close reason", async () => {
        const t = setup();
        streamThreeSegments(t);
        t.first.deliver({ message_type: "transcriber_error", error: "Transcriber failed" });
        t.first.drop();

        await until(() => t.of(RealtimeEvents.CLOSE).length > 0);
        expect(t.of(RealtimeEvents.RECONNECTING)).toHaveLength(0);
        expect(mockSockets).toHaveLength(1);
    });

    it("leaves out a carried commit too short for the new session to accept", async () => {
        const t = setup();
        t.first.deliver(started("s1", "token-1"));
        t.connection.send({ audioBase64: pcm(0, 1) });
        t.first.drop();
        t.connection.send({ audioBase64: pcm(RATE, 0.1), commit: true });
        t.connection.send({ audioBase64: pcm(1.1 * RATE, 0.4) });
        t.connection.commit();

        const second = await t.nextSocket();
        second.deliver({ message_type: "session_state_reset", previous_session_id: "s1", reason: "expired" });
        second.deliver(started("s2", "token-2"));

        const carried = t.audioSent(second);
        expect(carried.map((m) => m.commit)).toEqual([true]);
        expect(samplesOf(carried).length).toBe(0.5 * RATE * 2);
    });

    it("retries a reset that never completes as a new session, announcing the reset once", async () => {
        const t = setup({ timing: { greetingTimeoutMs: 20 } });
        streamThreeSegments(t);
        t.first.drop();
        const second = await t.nextSocket();
        const retried = t.nextSocket();
        second.deliver({ message_type: "session_state_reset", previous_session_id: "s1", reason: "expired" });

        const third = await retried;
        expect(t.reconnectHeaders[1]).toEqual({});
        third.deliver(started("s2"));
        expect(t.of(RealtimeEvents.SESSION_STATE_RESET)).toHaveLength(1);
    });

    it("emits close once when a greeting arrives while the caller's close is in progress", async () => {
        const t = setup({ maxBufferedSeconds: 1 });
        streamThreeSegments(t);
        t.first.drop();
        const second = await t.nextSocket();
        second.deferClose = true;

        t.connection.close();
        second.deliver(resumed(0.5, "token-2", null));
        second.drop(1000);

        await new Promise((resolve) => setTimeout(resolve, 20));
        expect(mockSockets).toHaveLength(2);
        expect(t.of(RealtimeEvents.CLOSE)).toHaveLength(1);
    });

    it("delivers the commit carried by a greeting whose audio is gone before starting a new session", async () => {
        const t = setup({ maxBufferedSeconds: 1 });
        streamThreeSegments(t);
        t.first.deliver(committed(0, "zero"));
        t.first.drop();
        const second = await t.nextSocket();
        const reopened = t.nextSocket();
        second.deliver(resumed(1.0, "token-2", { segment_index: 1, text: "one" }));
        await reopened;

        expect(t.commits().map((c) => c.text)).toEqual(["zero", "one"]);
    });

    it("keeps dropping duplicate commits that arrive while the caller's close is in progress", async () => {
        const t = setup();
        streamThreeSegments(t);
        t.first.deliver(committed(0, "zero"));
        t.first.drop();
        const second = await t.nextSocket();
        second.deferClose = true;
        t.connection.on(RealtimeEvents.SESSION_RESUMED, () => t.connection.close());
        second.deliver(resumed(0, "token-2", null));

        second.deliver(committed(0, "zero"));
        second.deliver(committed(1, "one"));
        second.drop(1000);

        expect(t.commits().map((c) => c.segment_index)).toEqual([0, 1]);
        expect(t.of(RealtimeEvents.CLOSE)).toHaveLength(1);
    });

    it("starts no new session when the caller closes on the reset", async () => {
        const t = setup();
        streamThreeSegments(t);
        t.first.drop();
        t.connection.send({ audioBase64: pcm(3 * RATE, 0.5) });
        const second = await t.nextSocket();
        second.deferClose = true;
        t.connection.on(RealtimeEvents.SESSION_STATE_RESET, () => t.connection.close());

        second.deliver(started("s2"));
        second.drop(1000);

        expect(t.of(RealtimeEvents.SESSION_STARTED).map((s) => (s as { session_id: string }).session_id)).toEqual([
            "s1",
        ]);
        expect(t.audioSent(second)).toEqual([]);
        expect(t.of(RealtimeEvents.CLOSE)).toHaveLength(1);
    });

    it("reports the dropped connection's close code and reason on every attempt", async () => {
        const t = setup({ timing: { greetingTimeoutMs: 5 } });
        streamThreeSegments(t);
        t.first.drop(1001);

        await until(() => t.of(RealtimeEvents.RECONNECTING).length >= 2);
        const attempts = t.of(RealtimeEvents.RECONNECTING).slice(0, 2);
        expect(attempts).toEqual([
            { session_id: "s1", attempt: 1, delay_ms: expect.any(Number), code: 1001, reason: "" },
            { session_id: "s1", attempt: 2, delay_ms: expect.any(Number), code: 1001, reason: "" },
        ]);
    });

    it("gives up at once when the server refuses the reconnect handshake", async () => {
        const t = setup({ refuseWith: 403 });
        streamThreeSegments(t);
        t.first.drop();

        await until(() => t.of(RealtimeEvents.CLOSE).length > 0);
        expect(t.reconnectHeaders).toHaveLength(1);
        expect((t.of(RealtimeEvents.ERROR)[0] as Error).message).toContain(
            "after 1 attempts: Unexpected server response: 403",
        );
    });

    it.each([408, 429])("keeps retrying a handshake refused with %i", async (status) => {
        const t = setup({ refuseWith: status, timing: { maxAttempts: 3 } });
        streamThreeSegments(t);
        t.first.drop();

        await until(() => t.of(RealtimeEvents.CLOSE).length > 0);
        expect(t.reconnectHeaders).toHaveLength(3);
    });

    it("shares the attempt budget between drops until the session makes progress", async () => {
        const t = setup();
        streamThreeSegments(t);
        t.first.drop();
        const second = await t.nextSocket();
        second.deliver(resumed(0, "token-2", null));

        second.drop();
        const third = await t.nextSocket();
        third.deliver(resumed(0, "token-3", null));
        third.deliver(committed(0, "zero"));
        third.drop();
        await t.nextSocket();

        expect(t.of(RealtimeEvents.RECONNECTING).map((e) => (e as { attempt: number }).attempt)).toEqual([1, 2, 1]);
    });

    it("forgets audio a received commit covers", async () => {
        let now = 0;
        const clock = jest.spyOn(Date, "now").mockImplementation(() => now);
        try {
            const t = setup();
            t.first.deliver(started("s1", "token-1"));
            for (let second = 0; second < 70; second++) {
                now = second * 1000;
                t.connection.send({ audioBase64: pcm(second * RATE, 1) });
            }
            now = 70_000;
            t.first.deliver(committed(0, "zero"));
            t.first.drop();

            const second = await t.nextSocket();
            const reopened = t.nextSocket();
            second.deliver(resumed(5, "token-2", { segment_index: 0, text: "zero" }));
            await reopened;
            expect(t.reconnectHeaders[1]).toEqual({});
        } finally {
            clock.mockRestore();
        }
    });

    it("sends the first chunk's previous text again when the server resumes from the start", async () => {
        const t = setup();
        t.first.deliver(started("s1", "token-1"));
        t.first.drop();
        t.connection.send({ audioBase64: pcm(0, 0.5), previousText: "earlier context" });
        t.connection.send({ audioBase64: pcm(0.5 * RATE, 0.5) });

        const second = await t.nextSocket();
        second.deliver(resumed(0, "token-2", null));
        const replay = t.audioSent(second);
        expect(replay[0].previous_text).toBe("earlier context");
        expect(replay.slice(1).every((m) => m.previous_text === undefined)).toBe(true);

        second.drop();
        const third = await t.nextSocket();
        third.deliver(resumed(0.5, "token-3", null));
        expect(t.audioSent(third).every((m) => m.previous_text === undefined)).toBe(true);
    });

    it("sends previous text again when it came with an empty first chunk", async () => {
        const t = setup();
        t.first.deliver(started("s1", "token-1"));
        t.connection.send({ audioBase64: "", previousText: "earlier context" });
        t.connection.send({ audioBase64: pcm(0, 0.5) });
        t.first.drop();

        const second = await t.nextSocket();
        second.deliver(resumed(0, "token-2", null));
        const replay = t.audioSent(second);
        expect(replay[0].previous_text).toBe("earlier context");
        expect(replay.slice(1).every((m) => m.previous_text === undefined)).toBe(true);
    });

    it("sends previous text again when no audio followed it before the drop", async () => {
        const t = setup();
        t.first.deliver(started("s1", "token-1"));
        t.connection.send({ audioBase64: "", previousText: "earlier context" });
        t.first.drop();

        const second = await t.nextSocket();
        second.deliver(resumed(0, "token-2", null));
        expect(t.audioSent(second)).toEqual([
            expect.objectContaining({ audio_base_64: "", commit: false, previous_text: "earlier context" }),
        ]);

        t.connection.send({ audioBase64: pcm(0, 0.5) });
        expect(
            t
                .audioSent(second)
                .slice(1)
                .every((m) => m.previous_text === undefined),
        ).toBe(true);
    });

    it("carries previous text into a reset session when no audio followed it before the drop", async () => {
        const t = setup();
        t.first.deliver(started("s1", "token-1"));
        t.connection.send({ audioBase64: "", previousText: "earlier context" });
        t.first.drop();

        const second = await t.nextSocket();
        second.deliver(started("s2", "token-2"));
        expect(t.audioSent(second).map((m) => m.previous_text)).toEqual(["earlier context"]);
    });

    it("closes after the held audio and commit go out when asked to close while reconnecting", async () => {
        const t = setup();
        streamThreeSegments(t);
        t.first.deliver(committed(0, "zero"));
        t.first.deliver(committed(1, "one"));
        t.first.deliver(committed(2, "two"));
        t.first.drop();
        t.connection.send({ audioBase64: pcm(3 * RATE, 0.5) });
        t.connection.commit();
        t.connection.closeWhenSent();
        expect(t.of(RealtimeEvents.CLOSE)).toEqual([]);

        const second = await t.nextSocket();
        second.deliver(resumed(3, "token-2", { segment_index: 2, text: "two" }));

        expect(t.audioSent(second).map((m) => m.commit)).toEqual([true]);
        expect(second.readyState).toBe(MockSocket.CLOSED);
        expect(t.of(RealtimeEvents.CLOSE)).toHaveLength(1);
    });

    it("stops reconnecting when the caller closes during backoff", async () => {
        const t = setup({ timing: { initialDelayMs: 50, maxDelayMs: 50 } });
        streamThreeSegments(t);
        t.first.drop();
        expect(t.of(RealtimeEvents.RECONNECTING)).toHaveLength(1);

        t.connection.close();
        await new Promise((resolve) => setTimeout(resolve, 80));

        expect(t.reconnectHeaders).toEqual([]);
        expect(t.of(RealtimeEvents.CLOSE)).toHaveLength(1);
        expect(t.of(RealtimeEvents.ERROR)).toEqual([]);
    });
    it("paces a long replay and sends audio that arrives meanwhile after it, in order", async () => {
        const t = setup({ timing: { replaySpeed: 100 } });
        t.first.deliver(started("s1", "token-1"));
        t.connection.send({ audioBase64: pcm(0, 6) });
        t.first.drop();

        const second = await t.nextSocket();
        second.deliver(resumed(0, "token-2", null));
        expect(t.of(RealtimeEvents.SESSION_RESUMED)).toHaveLength(1);
        expect(t.audioSent(second)).toHaveLength(1);

        t.connection.send({ audioBase64: pcm(6 * RATE, 0.5) });
        t.connection.commit();
        expect(t.audioSent(second)).toHaveLength(1);

        await until(() => t.audioSent(second).length === 4);
        t.connection.send({ audioBase64: pcm(6.5 * RATE, 0.1) });
        await until(() => t.audioSent(second).length === 5);

        const sent = t.audioSent(second);
        expect(sent.map((m) => m.commit)).toEqual([false, false, false, true, false]);
        const samples = samplesOf(sent);
        expect(samples.length).toBe(6.6 * RATE * 2);
        for (const sample of [0, 2 * RATE, 6 * RATE, 6.6 * RATE - 1]) {
            expect(samples.readInt16LE(sample * 2)).toBe(sample % 32768);
        }
        expect(t.of(RealtimeEvents.ERROR)).toEqual([]);
    });

    it("starts the replay over on the next socket when the connection drops during it", async () => {
        const t = setup({ timing: { replaySpeed: 100 } });
        t.first.deliver(started("s1", "token-1"));
        t.connection.send({ audioBase64: pcm(0, 6) });
        t.first.drop();

        const second = await t.nextSocket();
        second.deliver(resumed(0, "token-2", null));
        expect(t.audioSent(second)).toHaveLength(1);
        second.drop();

        const third = await t.nextSocket();
        expect(t.reconnectHeaders[1]["xi-resume-token"]).toBe("token-2");
        third.deliver(resumed(2, "token-3", null));
        await until(() => t.audioSent(third).length === 2);
        const samples = samplesOf(t.audioSent(third));
        expect(samples.length).toBe(4 * RATE * 2);
        expect(samples.readInt16LE(0)).toBe((2 * RATE) % 32768);

        await new Promise((resolve) => setTimeout(resolve, 50));
        expect(t.audioSent(second)).toHaveLength(1);
        expect(t.of(RealtimeEvents.RECONNECTING)).toHaveLength(2);
        expect(t.of(RealtimeEvents.ERROR)).toEqual([]);
    });

    it("carries only the audio a dropped replay never resent into a reset session", async () => {
        const t = setup({ timing: { replaySpeed: 100 } });
        t.first.deliver(started("s1", "token-1"));
        t.connection.send({ audioBase64: pcm(0, 1) });
        t.first.drop();
        t.connection.send({ audioBase64: pcm(RATE, 6) });

        const second = await t.nextSocket();
        second.deliver(resumed(1, "token-2", null));
        expect(samplesOf(t.audioSent(second)).length).toBe(2 * RATE * 2);
        second.drop(1012);

        const third = await t.nextSocket();
        third.deliver({ message_type: "session_state_reset", previous_session_id: "s1", reason: "expired" });
        third.deliver(started("s2", "token-3"));
        await until(() => samplesOf(t.audioSent(third)).length === 4 * RATE * 2);
        expect(samplesOf(t.audioSent(third)).readInt16LE(0)).toBe((3 * RATE) % 32768);
        expect(t.of(RealtimeEvents.RECONNECTING).map((e) => (e as { code: number }).code)).toEqual([1006, 1012]);

        third.drop();
        const fourth = await t.nextSocket();
        fourth.deliver({ message_type: "session_state_reset", previous_session_id: "s2", reason: "expired" });
        fourth.deliver(started("s3", "token-4"));
        await new Promise((resolve) => setTimeout(resolve, 100));
        expect(t.audioSent(fourth)).toEqual([]);
    });

    it("with diarize, carries no audio from before the drop into a reset session after a dropped replay", async () => {
        const t = setup({ diarize: true, timing: { replaySpeed: 100 } });
        streamThreeSegments(t);
        t.first.deliver(committed(0, "zero"));
        t.first.deliver(diarized(0, "zero"));
        t.first.deliver(committed(1, "one"));
        t.first.deliver(committed(2, "two"));
        t.first.drop();
        t.connection.send({ audioBase64: pcm(3 * RATE, 1) });

        const second = await t.nextSocket();
        second.deliver(resumed(1, "token-2", { segment_index: 0, text: "zero" }));
        expect(samplesOf(t.audioSent(second)).readInt16LE(0)).toBe(RATE % 32768);
        second.drop(1012);

        const third = await t.nextSocket();
        third.deliver({ message_type: "session_state_reset", previous_session_id: "s1", reason: "expired" });
        third.deliver(started("s2", "token-3"));
        await until(() => samplesOf(t.audioSent(third)).length === RATE * 2);
        await new Promise((resolve) => setTimeout(resolve, 50));
        expect(samplesOf(t.audioSent(third)).length).toBe(RATE * 2);
        expect(samplesOf(t.audioSent(third)).readInt16LE(0)).toBe((3 * RATE) % 32768);
        expect(t.audioSent(third).some((m) => m.commit)).toBe(false);
    });

    it("keeps audio a long replay has not resent yet when a commit arrives during it", async () => {
        let now = 0;
        const clock = jest.spyOn(Date, "now").mockImplementation(() => now);
        try {
            const t = setup({ timing: { replaySpeed: 1 } });
            t.first.deliver(started("s1", "token-1"));
            for (let second = 0; second < 70; second++) {
                now = second * 1000;
                t.connection.send({ audioBase64: pcm(second * RATE, 1) });
            }
            t.first.drop();

            const second = await t.nextSocket();
            now = 70_000;
            second.deliver(resumed(0, "token-2", null));
            expect(t.audioSent(second)).toHaveLength(1);
            now = 200_000;
            second.deliver(committed(0, "zero"));
            second.drop();

            const third = await t.nextSocket();
            third.deliver(resumed(2, "token-3", null));
            expect(t.reconnectHeaders).toHaveLength(2);
            expect(t.of(RealtimeEvents.SESSION_STATE_RESET)).toEqual([]);
            expect(samplesOf(t.audioSent(third)).readInt16LE(0)).toBe((2 * RATE) % 32768);
        } finally {
            clock.mockRestore();
        }
    });

    it("renews the resume window when a commit arrives during a replay", async () => {
        let now = 0;
        const clock = jest.spyOn(Date, "now").mockImplementation(() => now);
        try {
            const t = setup({ timing: { windowMs: 1000, replaySpeed: 100 } });
            t.first.deliver(started("s1", "token-1"));
            t.connection.send({ audioBase64: pcm(0, 6) });
            t.first.drop();

            const second = await t.nextSocket();
            now = 900;
            second.deliver(resumed(0, "token-2", null));
            now = 1400;
            second.deliver(committed(0, "zero"));
            now = 1500;
            second.drop();
            await t.nextSocket();
            expect(t.of(RealtimeEvents.ERROR)).toEqual([]);
            expect(t.of(RealtimeEvents.RECONNECTING).map((e) => (e as { attempt: number }).attempt)).toEqual([1, 1]);
        } finally {
            clock.mockRestore();
        }
    });

    it("refuses audio while a session that cannot be resumed is closing during its replay", async () => {
        const t = setup({ timing: { replaySpeed: 100 } });
        t.first.deliver(started("s1", "token-1"));
        t.connection.send({ audioBase64: pcm(0, 1) });
        t.first.drop();
        t.connection.send({ audioBase64: pcm(RATE, 6) });

        const second = await t.nextSocket();
        second.deliver(started("s2"));
        second.deferClose = true;
        second.close();
        expect(() => t.connection.send({ audioBase64: pcm(7 * RATE, 0.5) })).toThrow("WebSocket is not connected");
    });

    it.each(["rate_limited", "resource_exhausted"])("retries a reconnect the server turns away as %s", async (type) => {
        const t = setup();
        streamThreeSegments(t);
        t.first.drop();

        const second = await t.nextSocket();
        const reopened = t.nextSocket();
        second.deliver({ message_type: type, error: "Try again later" });
        second.drop(1008, type);

        const third = await reopened;
        expect(t.reconnectHeaders[1]["xi-session-id"]).toBe("s1");
        third.deliver(resumed(0, "token-2", null));
        expect(t.of(RealtimeEvents.SESSION_RESUMED)).toHaveLength(1);
        expect(t.of(RealtimeEvents.RECONNECTING)).toHaveLength(2);
        expect(t.of(RealtimeEvents.ERROR)).toEqual([]);
        expect(t.of(RealtimeEvents.CLOSE)).toEqual([]);
    });

    it("gives up with the server's reason when every reconnect is turned away", async () => {
        const t = setup({ timing: { maxAttempts: 2 } });
        streamThreeSegments(t);
        t.first.drop();
        for (let attempt = 0; attempt < 2; attempt++) {
            const socket = await t.nextSocket();
            socket.deliver({ message_type: "rate_limited", error: "Too many sessions" });
        }
        await until(() => t.of(RealtimeEvents.CLOSE).length === 1);
        const [error] = t.of(RealtimeEvents.ERROR) as Error[];
        expect(error.message).toBe("Could not resume realtime session s1 after 2 attempts: Too many sessions");
    });

    it("keeps a rate_limited error on the first connection fatal", async () => {
        const t = setup();
        streamThreeSegments(t);
        t.first.deliver({ message_type: "rate_limited", error: "Too many sessions" });
        t.first.drop(1008, "rate_limited");
        expect(t.of(RealtimeEvents.CLOSE)).toHaveLength(1);
        expect(mockSockets).toHaveLength(1);
    });

    it("delivers every follow-up when they arrive after the next commit", () => {
        const t = setup();
        const seen = watchFollowUps(t);
        t.first.deliver(started("s1", "token-1"));
        t.first.deliver(committed(0, "zero"));
        t.first.deliver(committed(1, "one"));
        for (const message of [...followUps("zero"), ...followUps("one")]) {
            t.first.deliver(message);
        }

        expect(seen).toEqual([...eachFollowUp("zero"), ...eachFollowUp("one")]);
    });

    it.each([
        {
            id: "repeat",
            beforeDrop: [committed(0, "text 0"), committed(1, "text 1"), ...followUps("text 0")],
            repeated: committed(0, "text 0"),
            afterResume: followUps("text 0"),
            expected: followUps("text 0"),
        },
        {
            id: "missing original",
            beforeDrop: [committed(0, "text 0"), committed(1, "text 1"), ...followUps("text 0")],
            repeated: committed(1, "text 1"),
            afterResume: followUps("text 1"),
            expected: [...followUps("text 0"), ...followUps("text 1")],
        },
        {
            id: "identical text",
            beforeDrop: [committed(0, "hello"), ...followUps("hello"), committed(1, "hello")],
            repeated: committed(0, "hello"),
            afterResume: [...followUps("hello"), ...followUps("hello")],
            expected: [...followUps("hello"), ...followUps("hello")],
        },
        {
            id: "identical text, late follow-up first",
            beforeDrop: [committed(0, "hello"), ...taggedFollowUps("hello", 0), committed(1, "hello")],
            repeated: committed(0, "hello"),
            afterResume: [...taggedFollowUps("hello", 1), ...taggedFollowUps("hello", 0)],
            expected: [...taggedFollowUps("hello", 0), ...taggedFollowUps("hello", 1), ...taggedFollowUps("hello", 0)],
        },
        {
            id: "identical text, repeat first",
            beforeDrop: [committed(0, "hello"), ...taggedFollowUps("hello", 0), committed(1, "hello")],
            repeated: committed(0, "hello"),
            afterResume: [...taggedFollowUps("hello", 0), ...taggedFollowUps("hello", 1)],
            expected: [...taggedFollowUps("hello", 0), ...taggedFollowUps("hello", 1)],
        },
        {
            id: "repeat without follow-ups expires",
            beforeDrop: [committed(0, "Yes."), ...followUps("Yes.")],
            repeated: committed(0, "Yes."),
            afterResume: [committed(1, "No."), ...followUps("No."), committed(2, "Yes."), ...followUps("Yes.")],
            expected: [...followUps("Yes."), ...followUps("No."), ...followUps("Yes.")],
        },
    ])("drops only exact copies of follow-ups after a commit sent again: $id", async ({
        beforeDrop,
        repeated,
        afterResume,
        expected,
    }) => {
        const t = setup();
        const received: unknown[] = [];
        for (const event of FOLLOW_UP_EVENTS) {
            t.connection.on(event, (data) => received.push(data));
        }
        streamThreeSegments(t);
        for (const message of beforeDrop) {
            t.first.deliver(message);
        }
        t.first.drop();
        const second = await t.nextSocket();
        second.deliver(resumed(0, "token-2", null));
        for (const message of [repeated, ...afterResume]) {
            second.deliver(message);
        }

        expect(received).toEqual(expected);
    });

    it("settles every waiting repeat with the first follow-up of each type", async () => {
        const t = setup();
        const received: unknown[] = [];
        for (const event of FOLLOW_UP_EVENTS) {
            t.connection.on(event, (data) => received.push(data));
        }
        streamThreeSegments(t);
        for (const [index, text] of [
            [0, "A"],
            [1, "B"],
        ] as const) {
            t.first.deliver(committed(index, text));
            for (const message of followUps(text)) {
                t.first.deliver(message);
            }
        }
        t.first.drop();
        const second = await t.nextSocket();
        second.deliver(resumed(0, "token-2", null));
        second.deliver(committed(0, "A"));
        second.deliver(committed(1, "B"));
        for (const [index, text] of [
            [2, "X"],
            [3, "B"],
        ] as const) {
            second.deliver(committed(index, text));
            for (const message of followUps(text)) {
                second.deliver(message);
            }
        }

        expect(received).toEqual([...followUps("A"), ...followUps("B"), ...followUps("X"), ...followUps("B")]);
    });

    it("keeps follow-ups identical to a commit the resume reported as last, when it was already received", async () => {
        const t = setup();
        const received: unknown[] = [];
        for (const event of FOLLOW_UP_EVENTS) {
            t.connection.on(event, (data) => received.push(data));
        }
        streamThreeSegments(t);
        t.first.deliver(committed(0, "hello"));
        for (const message of followUps("hello")) {
            t.first.deliver(message);
        }
        t.first.drop();
        const second = await t.nextSocket();
        second.deliver(resumed(1.0, "token-2", { segment_index: 0, text: "hello" }));
        second.deliver(committed(1, "hello"));
        for (const message of followUps("hello")) {
            second.deliver(message);
        }

        expect(received).toEqual([...followUps("hello"), ...followUps("hello")]);
    });

    it("treats a follow-up with its keys in another order as the same copy", async () => {
        const t = setup();
        const received: unknown[] = [];
        t.connection.on(RealtimeEvents.EDITED_TRANSCRIPT, (data) => received.push(data));
        streamThreeSegments(t);
        t.first.deliver(committed(0, "zero"));
        t.first.deliver({ message_type: "edited_transcript", text: "zero", edited_text: "Zero" });
        t.first.drop();
        const second = await t.nextSocket();
        second.deliver(resumed(0, "token-2", null));
        second.deliver(committed(0, "zero"));
        second.deliver({ edited_text: "Zero", text: "zero", message_type: "edited_transcript" });

        expect(received).toHaveLength(1);
    });

    it("holds back a live commit too short for the resumed session until enough audio follows", async () => {
        const t = setup();
        t.first.deliver(started("s1", "token-1"));
        t.connection.send({ audioBase64: pcm(0, 1) });
        t.connection.commit();
        t.first.deliver(committed(0, "zero"));
        t.connection.send({ audioBase64: pcm(RATE, 0.5) });
        t.first.drop();
        const second = await t.nextSocket();
        second.deliver(resumed(1.4, "token-2", { segment_index: 0, text: "zero" }));
        expect(t.audioSent(second).map((m) => m.commit)).toEqual([false]);

        t.connection.commit();
        t.connection.send({ audioBase64: pcm(1.5 * RATE, 0.1), commit: true });
        t.connection.commit();
        expect(t.audioSent(second).map((m) => m.commit)).toEqual([false, false]);

        t.connection.send({ audioBase64: pcm(1.6 * RATE, 0.15), commit: true });
        t.connection.send({ audioBase64: pcm(1.75 * RATE, 0.1) });
        t.connection.commit();
        expect(t.audioSent(second).map((m) => m.commit)).toEqual([false, false, true, false, true]);
        expect(samplesOf(t.audioSent(second)).length).toBe(0.45 * RATE * 2);
        expect(t.of(RealtimeEvents.CLOSE)).toEqual([]);
    });

    it("sends a short live commit as before on a new session that cannot be resumed", async () => {
        const t = setup();
        streamThreeSegments(t);
        t.first.drop();
        const second = await t.nextSocket();
        second.deliver(started("s2"));
        const carried = t.audioSent(second).length;

        t.connection.commit();
        expect(
            t
                .audioSent(second)
                .slice(carried)
                .map((m) => m.commit),
        ).toEqual([true]);
    });
});

describe("SentAudioBuffer", () => {
    const second = (value = 0) => Buffer.alloc(RATE * 2, value);

    it("holds the last 660 seconds of audio", () => {
        const buffer = new SentAudioBuffer(2);
        for (let i = 0; i < 700; i++) {
            buffer.appendAudio(second(), RATE, 0);
        }
        expect(buffer.position).toBe(700);
        expect(buffer.start).toBe(40);
    });

    it("on a commit, keeps audio sent in the last minute and at least a minute of audio", () => {
        const buffer = new SentAudioBuffer(2);
        for (let i = 0; i < 120; i++) {
            buffer.appendAudio(second(), RATE, i * 1000);
        }
        buffer.forgetCommitted(120_000);
        expect(buffer.start).toBe(60);

        const burst = new SentAudioBuffer(2);
        for (let i = 0; i < 120; i++) {
            burst.appendAudio(second(), RATE, 0);
        }
        burst.forgetCommitted(1_000);
        expect(burst.start).toBe(0);
        burst.forgetCommitted(120_000);
        expect(burst.start).toBe(60);
    });

    it("continues a replay with the commits appended since, even at the position it reached", () => {
        const buffer = new SentAudioBuffer(2);
        buffer.appendAudio(Buffer.from(pcm(0, 1), "base64"), RATE, 0, "context");
        buffer.appendCommit();
        const position = buffer.position;
        const commits = buffer.commits;
        buffer.appendCommit();
        buffer.appendAudio(Buffer.from(pcm(RATE, 0.5), "base64"), RATE, 0);
        expect(buffer.replayFrom(position, commits).map((c) => [c.audio.length, c.commit, c.previousText])).toEqual([
            [0, true, undefined],
            [RATE, false, undefined],
        ]);
        expect(buffer.replayFrom(position).map((c) => c.commit)).toEqual([false]);
    });

    it("keeps audio to resend until it has been resent, and counts it as sent from then", () => {
        const buffer = new SentAudioBuffer(2);
        for (let i = 0; i < 120; i++) {
            buffer.appendAudio(second(), RATE, 0);
        }
        buffer.unsentFrom(30);
        buffer.forgetCommitted(500_000);
        expect(buffer.start).toBe(30);

        buffer.sentBetween(30, 40, 100_000);
        buffer.forgetCommitted(500_000);
        expect(buffer.start).toBe(40);
        buffer.forgetCommitted(120_000);
        expect(buffer.start).toBe(40);
    });
});

describe("session resume timing", () => {
    it("matches the server's resume window and the agreed retry policy", () => {
        expect(DEFAULT_SESSION_RESUME_TIMING).toMatchObject({
            initialDelayMs: 500,
            maxDelayMs: 10_000,
            maxAttempts: 15,
            windowMs: 600_000,
            stableMs: 60_000,
            replaySpeed: 8,
        });
    });

    it.each([
        [1, 250, 500],
        [3, 1000, 2000],
        [6, 5000, 10_000],
        [9, 5000, 10_000],
    ])("waits between half and all of the capped exponential delay before attempt %i", (attempt, low, high) => {
        const random = jest.spyOn(Math, "random");
        try {
            random.mockReturnValue(0);
            expect(reconnectDelayMs(attempt, DEFAULT_SESSION_RESUME_TIMING)).toBe(low);
            random.mockReturnValue(0.999999);
            expect(reconnectDelayMs(attempt, DEFAULT_SESSION_RESUME_TIMING)).toBe(high);
        } finally {
            random.mockRestore();
        }
    });
});

describe("ScribeRealtime session resume", () => {
    const options = {
        modelId: "scribe_v2_realtime",
        audioFormat: AudioFormat.PCM_16000,
        sampleRate: RATE,
        commitStrategy: CommitStrategy.MANUAL,
    };

    it("opts in on the URL and reconnects to the same URL with the api key and resume headers", async () => {
        const scribe = new ScribeRealtime({ apiKey: "test_api_key" });
        const connection = await scribe.connect({ ...options, sessionResume: true });
        connections.push(connection);
        const first = mockSockets[0];
        first.open();
        expect(new URL(first.url).searchParams.get("enable_session_resume")).toBe("true");

        first.deliver(started("s1", "token-1"));
        first.drop();
        await until(() => mockSockets.length === 2, 3000);

        expect(mockSockets[1].url).toBe(first.url);
        expect(mockSockets[1].options.headers).toEqual({
            "xi-api-key": "test_api_key",
            "xi-session-id": "s1",
            "xi-resume-token": "token-1",
            "xi-resume-last-segment-index": "-1",
        });
    });

    it("pauses a URL stream while reconnecting and closes after its final commit goes out", async () => {
        mockFfmpeg.length = 0;
        const scribe = new ScribeRealtime({ apiKey: "test_api_key" });
        const connection = await scribe.connect({
            modelId: "scribe_v2_realtime",
            url: "https://example.com/stream.mp3",
            sessionResume: true,
        });
        connections.push(connection);
        const closes: unknown[] = [];
        connection.on(RealtimeEvents.CLOSE, () => closes.push(true));
        const first = mockSockets[0];
        first.open();
        await until(() => mockFfmpeg.length === 1);
        const ffmpeg = mockFfmpeg[0].stdout;
        first.deliver(started("s1", "token-1"));
        ffmpeg.write(Buffer.from(pcm(0, 0.5), "base64"));
        await until(() => first.sent.length === 1);

        first.drop();
        expect(ffmpeg.isPaused()).toBe(true);
        ffmpeg.write(Buffer.from(pcm(0.5 * RATE, 0.5), "base64"));
        ffmpeg.end();
        await until(() => mockSockets.length === 2, 3000);
        const second = mockSockets[1];
        second.open();
        expect(closes).toEqual([]);

        second.deliver(resumed(0, "token-2", null));
        expect(ffmpeg.isPaused()).toBe(true);
        await until(() => !ffmpeg.isPaused());
        await until(() => closes.length === 1);

        const sent = second.sent.filter((m) => m.message_type === "input_audio_chunk");
        expect(samplesOf(sent).length).toBe(RATE * 2);
        expect(sent.at(-1)?.commit).toBe(true);
    });

    it("leaves the URL unchanged without the option", async () => {
        const scribe = new ScribeRealtime({ apiKey: "test_api_key" });
        connections.push(await scribe.connect({ ...options, sessionResume: false }));
        mockSockets[0].open();
        expect(new URL(mockSockets[0].url).searchParams.has("enable_session_resume")).toBe(false);
    });
});
