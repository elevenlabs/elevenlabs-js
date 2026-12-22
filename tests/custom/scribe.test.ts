import { describe, it, expect, jest, beforeEach } from "@jest/globals";

// Mock `ws` before importing ScribeRealtime so it never opens a real socket.
let capturedUrl: string | undefined;
let capturedOptions: { headers?: Record<string, string> } | undefined;
let capturedSocket: { listeners: Record<string, Array<(...args: unknown[]) => void>> } | undefined;

// No ffmpeg on the machine: `which ffmpeg` fails.
jest.mock("node:child_process", () => ({
    __esModule: true,
    execSync: () => {
        throw new Error("not found");
    },
    spawn: () => {
        throw new Error("spawn must not be reached without ffmpeg");
    },
}));

jest.mock("ws", () => {
    return {
        __esModule: true,
        default: class FakeWebSocket {
            static OPEN = 1;
            readyState = 0;
            listeners: Record<string, Array<(...args: unknown[]) => void>> = {};
            constructor(url: string, options?: { headers?: Record<string, string> }) {
                capturedUrl = url;
                capturedOptions = options;
                capturedSocket = this;
            }
            on(event: string, listener: (...args: unknown[]) => void) {
                (this.listeners[event] ??= []).push(listener);
            }
            send() {}
            close() {}
        },
    };
});

import { ScribeRealtime, AudioFormat, CommitStrategy } from "../../src/wrapper/realtime/scribe";
import { RealtimeConnection, RealtimeEvents } from "../../src/wrapper/realtime/connection";
const TEST_API_KEY = "test_api_key";
const TEST_MODEL_ID = "scribe_v2_realtime";

/** The options every connect() call needs, so tests only state what they exercise. */
const REQUIRED_OPTIONS = {
    modelId: TEST_MODEL_ID,
    audioFormat: AudioFormat.PCM_16000,
    sampleRate: 16000,
};

async function connect(
    overrides: Record<string, unknown> = {},
    clientOptions: { apiKey?: string; baseUrl?: string } = { apiKey: TEST_API_KEY }
): Promise<{ url: URL; headers: Record<string, string> }> {
    capturedUrl = undefined;
    capturedOptions = undefined;

    const scribe = new ScribeRealtime(clientOptions);
    const connection = await scribe.connect({ ...REQUIRED_OPTIONS, ...overrides });
    connection.close();

    if (!capturedUrl) {
        throw new Error("WebSocket was never constructed");
    }
    return { url: new URL(capturedUrl), headers: capturedOptions?.headers ?? {} };
}

/**
 * Every query parameter on the URL, sorted so assertions don't depend on the
 * order the builder happens to append in.
 */
function queryParams(url: URL): Array<[string, string]> {
    return [...url.searchParams.entries()].sort(([keyA, valueA], [keyB, valueB]) =>
        keyA === keyB ? valueA.localeCompare(valueB) : keyA.localeCompare(keyB)
    );
}

describe("ScribeRealtime handshake URL", () => {
    beforeEach(() => {
        capturedUrl = undefined;
        capturedOptions = undefined;
    });

    it("targets the realtime endpoint, upgrading the scheme to websocket", async () => {
        const secure = await connect({}, { apiKey: TEST_API_KEY });
        expect(secure.url.protocol).toBe("wss:");
        expect(secure.url.pathname).toBe("/v1/speech-to-text/realtime");

        const insecure = await connect({}, { apiKey: TEST_API_KEY, baseUrl: "http://localhost:8080" });
        expect(insecure.url.protocol).toBe("ws:");
        expect(insecure.url.host).toBe("localhost:8080");
        expect(insecure.url.pathname).toBe("/v1/speech-to-text/realtime");
    });

    // Asserting the exhaustive parameter set is what catches a parameter being
    // appended twice, or leaking in when the caller never asked for it.
    it("sends nothing beyond the required parameters when no options are set", async () => {
        const { url } = await connect();

        expect(queryParams(url)).toEqual([
            ["audio_format", "pcm_16000"],
            ["model_id", TEST_MODEL_ID],
        ]);
    });

    // Likewise exhaustive: a renamed, miscased, dropped or duplicated parameter
    // fails here rather than silently reaching the server.
    it("serializes every supported option to its documented parameter name", async () => {
        const { url } = await connect({
            commitStrategy: CommitStrategy.VAD,
            vadSilenceThresholdSecs: 1.5,
            vadThreshold: 0.4,
            minSpeechDurationMs: 100,
            minSilenceDurationMs: 200,
            languageCode: "en",
            secondaryLanguages: ["nl", "de"],
            includeTimestamps: false,
            includeLanguageDetection: true,
            keyterms: ["ElevenLabs", "Scribe"],
            noVerbatim: true,
            diarize: true,
            inferSpeakerNames: true,
            entityDetection: ["pii", "email_address"],
            entityRedaction: ["pci", "name"],
            entityRedactionMode: "entity_type",
            filterBackgroundAudio: true,
            enableLogging: false,
            token: "sutkn_1234567890",
            transcriptEdit: "Write all dates in ISO 8601 format (YYYY-MM-DD)",
        });

        expect(queryParams(url)).toEqual([
            ["audio_format", "pcm_16000"],
            ["commit_strategy", "vad"],
            ["diarize", "true"],
            ["enable_logging", "false"],
            ["entity_detection", "email_address"],
            ["entity_detection", "pii"],
            ["entity_redaction", "name"],
            ["entity_redaction", "pci"],
            ["entity_redaction_mode", "entity_type"],
            ["filter_background_audio", "true"],
            ["include_language_detection", "true"],
            ["include_timestamps", "false"],
            ["infer_speaker_names", "true"],
            ["keyterms", "ElevenLabs"],
            ["keyterms", "Scribe"],
            ["language_code", "en"],
            ["min_silence_duration_ms", "200"],
            ["min_speech_duration_ms", "100"],
            ["model_id", TEST_MODEL_ID],
            ["no_verbatim", "true"],
            ["secondary_languages", "de"],
            ["secondary_languages", "nl"],
            ["token", "sutkn_1234567890"],
            ["transcript_edit", "Write all dates in ISO 8601 format (YYYY-MM-DD)"],
            ["vad_silence_threshold_secs", "1.5"],
            ["vad_threshold", "0.4"],
        ]);
    });

    // `false` is a meaningful value here: dropping it would silently re-enable
    // logging, or leave the server on a different default than the caller asked for.
    it("transmits booleans that are explicitly false rather than dropping them", async () => {
        const { url } = await connect({
            includeTimestamps: false,
            includeLanguageDetection: false,
            noVerbatim: false,
            diarize: false,
            inferSpeakerNames: false,
            filterBackgroundAudio: false,
            enableLogging: false,
        });

        expect(url.searchParams.get("include_timestamps")).toBe("false");
        expect(url.searchParams.get("include_language_detection")).toBe("false");
        expect(url.searchParams.get("no_verbatim")).toBe("false");
        expect(url.searchParams.get("diarize")).toBe("false");
        expect(url.searchParams.get("infer_speaker_names")).toBe("false");
        expect(url.searchParams.get("filter_background_audio")).toBe("false");
        expect(url.searchParams.get("enable_logging")).toBe("false");
    });

    it("accepts a bare string for entityDetection as well as a list", async () => {
        const { url } = await connect({ entityDetection: "all" });

        expect(url.searchParams.getAll("entity_detection")).toEqual(["all"]);
    });

    it("accepts a bare string for entityRedaction as well as a list", async () => {
        const { url } = await connect({ entityRedaction: "all" });

        expect(url.searchParams.getAll("entity_redaction")).toEqual(["all"]);
    });
});

describe("ScribeRealtime option validation", () => {
    beforeEach(() => {
        capturedUrl = undefined;
    });

    it.each([
        ["vadSilenceThresholdSecs", 0.3, 3.0],
        ["vadThreshold", 0.1, 0.9],
        ["minSpeechDurationMs", 50, 2000],
        ["minSilenceDurationMs", 50, 2000],
    ])("treats the %s bounds as inclusive", async (option, min, max) => {
        await expect(connect({ [option]: min })).resolves.toBeDefined();
        await expect(connect({ [option]: max })).resolves.toBeDefined();

        await expect(connect({ [option]: min - 0.05 })).rejects.toThrow(option);
        await expect(connect({ [option]: max + 0.05 })).rejects.toThrow(option);
    });

});

describe("ScribeRealtime authentication", () => {
    beforeEach(() => {
        capturedUrl = undefined;
        capturedOptions = undefined;
    });

    it("authenticates with the api key header when no token is given", async () => {
        const { url, headers } = await connect();

        expect(headers).toStrictEqual({ "xi-api-key": TEST_API_KEY });
        expect(url.searchParams.has("token")).toBe(false);
    });

    // The point of a token is connecting without an api key at all, so the
    // credential header must not be required to build the request.
    it("omits the api key header when authenticating with a token alone", async () => {
        const { url, headers } = await connect({ token: "sutkn_1234567890" }, {});

        expect(headers).toStrictEqual({});
        expect(url.searchParams.get("token")).toBe("sutkn_1234567890");
    });

    // The server authenticates the token and never falls back to the key, so
    // sending it would transmit a long-lived credential that cannot be used.
    it("does not send the api key when a token is supplied alongside one", async () => {
        const { url, headers } = await connect({ token: "sutkn_1234567890" });

        expect(headers).toStrictEqual({});
        expect(url.searchParams.get("token")).toBe("sutkn_1234567890");
    });

    it("resolves an api key supplied as a function or promise", async () => {
        const fromFunction = await connect({}, { apiKey: (() => TEST_API_KEY) as never });
        expect(fromFunction.headers).toStrictEqual({ "xi-api-key": TEST_API_KEY });

        const fromPromise = await connect({}, { apiKey: Promise.resolve(TEST_API_KEY) as never });
        expect(fromPromise.headers).toStrictEqual({ "xi-api-key": TEST_API_KEY });
    });

    it("refuses to connect without either credential", async () => {
        await expect(connect({}, {})).rejects.toThrow("API key is required");
    });
});

/** A socket that records its handlers so tests can push server messages through. */
class FakeSocket {
    readyState = 1;
    private handlers: Record<string, (arg: unknown) => void> = {};
    on(event: string, handler: (arg: unknown) => void): void {
        this.handlers[event] = handler;
    }
    deliver(message: unknown): void {
        this.handlers.message?.(JSON.stringify(message));
    }
    /** A frame exactly as received, for text the server never JSON-encoded. */
    deliverRaw(raw: string): void {
        this.handlers.message?.(raw);
    }
    send(): void {}
    close(): void {}
}

describe("RealtimeConnection message dispatch", () => {
    /** Subscribes to `events` and returns what each one received. */
    function listen(events: RealtimeEvents[]): {
        socket: FakeSocket;
        received: Record<string, unknown[]>;
    } {
        const socket = new FakeSocket();
        const connection = new RealtimeConnection(16000);
        connection.setWebSocket(socket as never);

        const received: Record<string, unknown[]> = {};
        for (const event of events) {
            received[event] = [];
            connection.on(event, (data) => received[event].push(data));
        }
        return { socket, received };
    }

    it.each([
        RealtimeEvents.FINAL_TRANSCRIPT,
        RealtimeEvents.FINAL_TRANSCRIPT_WITH_TIMESTAMPS,
        RealtimeEvents.COMMITTED_TRANSCRIPT_ENTITIES,
    ])("routes %s to its listener", (event) => {
        const { socket, received } = listen([event]);
        const payload = { message_type: event, text: "hello" };

        socket.deliver(payload);

        expect(received[event]).toEqual([payload]);
    });

    it("routes edited_transcript with both the committed and the edited text", () => {
        const { socket, received } = listen([RealtimeEvents.EDITED_TRANSCRIPT]);
        const payload = {
            message_type: "edited_transcript",
            text: "our next meeting is on the twelfth of July twenty twenty-six",
            edited_text: "our next meeting is on 2026-07-12",
        };

        socket.deliver(payload);

        expect(received[RealtimeEvents.EDITED_TRANSCRIPT]).toEqual([payload]);
    });

    it("routes redacted_transcript with both the committed and the redacted text", () => {
        const { socket, received } = listen([RealtimeEvents.REDACTED_TRANSCRIPT]);
        const payload = {
            message_type: "redacted_transcript",
            text: "my name is John Smith and my card number is 4242 4242 4242 4242",
            redacted_text: "my name is {NAME_0} and my card number is {CREDIT_CARD_0}",
        };

        socket.deliver(payload);

        expect(received[RealtimeEvents.REDACTED_TRANSCRIPT]).toEqual([payload]);
    });

    it("routes diarized_transcript with the committed text and each word's speaker", () => {
        const { socket, received } = listen([RealtimeEvents.DIARIZED_TRANSCRIPT]);
        const payload = {
            message_type: "diarized_transcript",
            segment_index: 0,
            text: "hi Anna",
            words: [
                { text: "hi", start: 0.0, end: 0.3, type: "word", speaker_id: "speaker_0", logprob: -0.1 },
                { text: " ", start: 0.3, end: 0.4, type: "spacing", speaker_id: "speaker_0", logprob: 0 },
                { text: "Anna", start: 0.4, end: 0.8, type: "word", speaker_id: null, logprob: -0.2 },
            ],
        };

        socket.deliver(payload);

        expect(received[RealtimeEvents.DIARIZED_TRANSCRIPT]).toEqual([payload]);
    });

    it("routes speakers_merged with the speaker ID to replace and its replacement", () => {
        const { socket, received } = listen([RealtimeEvents.SPEAKERS_MERGED]);
        const payload = { message_type: "speakers_merged", from_speaker_id: "speaker_2", to_speaker_id: "speaker_0" };

        socket.deliver(payload);

        expect(received[RealtimeEvents.SPEAKERS_MERGED]).toEqual([payload]);
    });

    it("routes speaker_names with the full map of speaker IDs to names", () => {
        const { socket, received } = listen([RealtimeEvents.SPEAKER_NAMES]);
        const payload = { message_type: "speaker_names", speaker_names: { speaker_0: "Anna", speaker_1: "Tom" } };

        socket.deliver(payload);

        expect(received[RealtimeEvents.SPEAKER_NAMES]).toEqual([payload]);
    });

    // A frame the server did not JSON-encode used to throw out of the socket
    // listener, which crashes the process and loses every later message.
    it("reports a malformed frame as an error event and keeps dispatching later messages", () => {
        const { socket, received } = listen([RealtimeEvents.ERROR, RealtimeEvents.PARTIAL_TRANSCRIPT]);
        const payload = { message_type: "partial_transcript", text: "still alive" };

        expect(() => socket.deliverRaw("this is not json")).not.toThrow();
        socket.deliver(payload);

        expect(received[RealtimeEvents.ERROR]).toHaveLength(1);
        expect(received[RealtimeEvents.ERROR][0]).toBeInstanceOf(SyntaxError);
        expect(received[RealtimeEvents.PARTIAL_TRANSCRIPT]).toEqual([payload]);
    });

    it("logs a malformed frame instead of throwing when no error listener is attached", () => {
        const socket = new FakeSocket();
        const connection = new RealtimeConnection(16000);
        connection.setWebSocket(socket as never);
        const logged = jest.spyOn(console, "error").mockImplementation(() => {});

        expect(() => socket.deliverRaw("this is not json")).not.toThrow();

        expect(logged).toHaveBeenCalledWith(expect.any(SyntaxError));
        logged.mockRestore();
    });

    // Parameter rejections arrive as a message before the socket closes; dropping
    // it leaves the caller with a closed connection and no reason why.
    it("routes invalid_request to both its listener and the generic error event", () => {
        const { socket, received } = listen([RealtimeEvents.INVALID_REQUEST, RealtimeEvents.ERROR]);
        const payload = {
            message_type: "invalid_request",
            error: "Number of keyterms cannot exceed 50. You provided 51 keyterms.",
        };

        socket.deliver(payload);

        expect(received[RealtimeEvents.INVALID_REQUEST]).toEqual([payload]);
        expect(received[RealtimeEvents.ERROR]).toEqual([payload]);
    });

    it("routes unaccepted_terms under the event name the SDK exposes", () => {
        const { socket, received } = listen([
            RealtimeEvents.UNACCEPTED_TERMS_ERROR,
            RealtimeEvents.ERROR,
        ]);
        const payload = { message_type: "unaccepted_terms", error: "terms not accepted" };

        socket.deliver(payload);

        expect(received[RealtimeEvents.UNACCEPTED_TERMS_ERROR]).toEqual([payload]);
        expect(received[RealtimeEvents.ERROR]).toEqual([payload]);
    });

});

describe("ScribeRealtime URL streaming without ffmpeg", () => {
    it("reports the missing ffmpeg as an error event instead of an unhandled rejection", async () => {
        const unhandled: unknown[] = [];
        const onUnhandled = (reason: unknown) => {
            unhandled.push(reason);
        };
        process.on("unhandledRejection", onUnhandled);

        try {
            const scribe = new ScribeRealtime({ apiKey: TEST_API_KEY });
            const connection = await scribe.connect({ modelId: TEST_MODEL_ID, url: "http://127.0.0.1/a.mp3" });
            const errors: unknown[] = [];
            connection.on(RealtimeEvents.ERROR, (error) => errors.push(error));

            for (const listener of capturedSocket?.listeners.open ?? []) {
                listener();
            }
            // Let the rejected promise (if any) reach the unhandledRejection hook.
            await new Promise((resolve) => setTimeout(resolve, 50));

            expect(unhandled).toEqual([]);
            expect(errors).toHaveLength(1);
            expect((errors[0] as Error).message).toContain("ffmpeg is required for URL streaming");
        } finally {
            process.off("unhandledRejection", onUnhandled);
        }
    });
});
