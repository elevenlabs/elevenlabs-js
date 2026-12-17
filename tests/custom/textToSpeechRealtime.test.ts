import type { IncomingMessage } from "node:http";
import type { AddressInfo } from "node:net";
import { afterEach, beforeEach, describe, expect, it, jest } from "@jest/globals";
import { type WebSocket, WebSocketServer } from "ws";
import { ElevenLabsClient } from "../../src/wrapper/ElevenLabsClient";
import {
    TextToSpeechRealtime,
    type TextToSpeechRealtimeConnection,
    TextToSpeechRealtimeEvents,
} from "../../src/wrapper/realtime/textToSpeech";

const VOICE_ID = "JBFqnCBsd6RMkjVDRZzb";

/** A local stand-in for the stream-input endpoint that records what the SDK sends. */
class FakeServer {
    public readonly received: Array<Record<string, unknown>> = [];
    public request: IncomingMessage | undefined;
    public socket: WebSocket | undefined;
    private readonly server: WebSocketServer;
    private readonly connected: Promise<WebSocket>;
    public readonly listening: Promise<void>;

    constructor() {
        this.server = new WebSocketServer({ host: "127.0.0.1", port: 0 });
        this.listening = new Promise((resolve) => this.server.once("listening", () => resolve()));
        this.connected = new Promise((resolve) => {
            this.server.on("connection", (socket, request) => {
                this.socket = socket;
                this.request = request;
                socket.on("message", (data) => this.received.push(JSON.parse(data.toString())));
                resolve(socket);
            });
        });
    }

    public get baseUrl(): string {
        return `http://127.0.0.1:${(this.server.address() as AddressInfo).port}`;
    }

    public get url(): URL {
        return new URL(this.request?.url ?? "/", "ws://127.0.0.1");
    }

    public async send(message: Record<string, unknown>): Promise<void> {
        (await this.connected).send(JSON.stringify(message));
    }

    /** Waits until the SDK has sent at least `count` messages. */
    public async waitForMessages(count: number): Promise<Array<Record<string, unknown>>> {
        for (let i = 0; i < 200 && this.received.length < count; i++) {
            await new Promise((resolve) => setTimeout(resolve, 5));
        }
        return this.received;
    }

    public close(): Promise<void> {
        for (const client of this.server.clients) {
            client.terminate();
        }
        return new Promise((resolve) => this.server.close(() => resolve()));
    }
}

/** Resolves with the next payload of `event`. */
function next<E extends TextToSpeechRealtimeEvents>(connection: TextToSpeechRealtimeConnection, event: E) {
    return new Promise((resolve) => connection.on(event, resolve));
}

describe("TextToSpeechRealtime", () => {
    let server: FakeServer;
    let connection: TextToSpeechRealtimeConnection | undefined;

    beforeEach(async () => {
        server = new FakeServer();
        await server.listening;
        connection = undefined;
    });

    afterEach(async () => {
        connection?.close();
        await server.close();
    });

    function realtime(options: { apiKey?: string } = { apiKey: "test-key" }) {
        const baseUrl = server.baseUrl;
        return new TextToSpeechRealtime({ ...options, baseUrl });
    }

    describe("handshake", () => {
        it("connects to the voice's stream-input endpoint with the api key header", async () => {
            connection = await realtime().connect({ voiceId: VOICE_ID });

            expect(server.url.pathname).toBe(`/v1/text-to-speech/${VOICE_ID}/stream-input`);
            expect(server.request?.headers["xi-api-key"]).toBe("test-key");
            expect([...server.url.searchParams.keys()]).toEqual([]);
        });

        it("serializes every option to its documented query parameter", async () => {
            connection = await realtime().connect({
                voiceId: VOICE_ID,
                modelId: "eleven_flash_v2_5",
                languageCode: "it",
                outputFormat: "pcm_24000",
                inactivityTimeout: 60,
                syncAlignment: true,
                autoMode: false,
                applyTextNormalization: "off",
                seed: 0,
                enableSsmlParsing: true,
                enableLogging: false,
            });

            expect(Object.fromEntries(server.url.searchParams)).toEqual({
                model_id: "eleven_flash_v2_5",
                language_code: "it",
                output_format: "pcm_24000",
                inactivity_timeout: "60",
                sync_alignment: "true",
                auto_mode: "false",
                apply_text_normalization: "off",
                seed: "0",
                enable_ssml_parsing: "true",
                enable_logging: "false",
            });
        });

        it("authenticates with a single-use token alone, without the api key", async () => {
            connection = await realtime().connect({ voiceId: VOICE_ID, token: "single-use" });

            expect(server.url.searchParams.get("single_use_token")).toBe("single-use");
            expect(server.request?.headers["xi-api-key"]).toBeUndefined();
        });

        it("resolves an api key supplied as a function", async () => {
            const tts = new TextToSpeechRealtime({ apiKey: () => "from-supplier", baseUrl: server.baseUrl });
            connection = await tts.connect({ voiceId: VOICE_ID });

            expect(server.request?.headers["xi-api-key"]).toBe("from-supplier");
        });

        it("refuses to connect without a credential", async () => {
            await expect(realtime({}).connect({ voiceId: VOICE_ID })).rejects.toThrow("API key is required");
        });

        it("rejects out-of-range numeric options before opening a socket", async () => {
            await expect(realtime().connect({ voiceId: VOICE_ID, inactivityTimeout: 181 })).rejects.toThrow(
                "inactivityTimeout",
            );
            await expect(realtime().connect({ voiceId: VOICE_ID, seed: -1 })).rejects.toThrow("seed");
            expect(server.request).toBeUndefined();
        });

        it("rejects when the handshake does not complete in time", async () => {
            const { createServer } = await import("node:net");
            const silent = createServer(() => undefined); // accepts TCP, never answers the upgrade
            await new Promise<void>((resolve) => silent.listen(0, "127.0.0.1", () => resolve()));
            try {
                const { port } = silent.address() as AddressInfo;
                const tts = new TextToSpeechRealtime({ apiKey: "test-key", baseUrl: `http://127.0.0.1:${port}` });
                await expect(tts.connect({ voiceId: VOICE_ID, handshakeTimeoutMs: 50 })).rejects.toThrow();
            } finally {
                silent.close();
            }
        });

        it("rejects when the server refuses the connection", async () => {
            const tts = realtime();
            await server.close();
            await expect(tts.connect({ voiceId: VOICE_ID })).rejects.toThrow();
        });

        it("is reachable from the client as textToSpeech.realtime", async () => {
            const client = new ElevenLabsClient({ apiKey: "test-key", baseUrl: server.baseUrl });
            connection = await client.textToSpeech.realtime.connect({ voiceId: VOICE_ID });

            expect(server.url.pathname).toBe(`/v1/text-to-speech/${VOICE_ID}/stream-input`);
            // The generated methods are still there.
            expect(typeof client.textToSpeech.convert).toBe("function");
        });
    });

    describe("messages sent", () => {
        it("opens with a single space and the settings in snake_case", async () => {
            connection = await realtime().connect({
                voiceId: VOICE_ID,
                voiceSettings: { stability: 0.5, similarityBoost: 0.8, useSpeakerBoost: true },
                generationConfig: { chunkLengthSchedule: [50, 120] },
                pronunciationDictionaryLocators: [{ pronunciationDictionaryId: "dict", versionId: "v1" }],
            });

            const [first] = await server.waitForMessages(1);
            expect(first).toEqual({
                text: " ",
                voice_settings: { stability: 0.5, similarity_boost: 0.8, use_speaker_boost: true },
                generation_config: { chunk_length_schedule: [50, 120] },
                pronunciation_dictionary_locators: [{ pronunciation_dictionary_id: "dict", version_id: "v1" }],
            });
        });

        it("sends text, flush and end in order", async () => {
            connection = await realtime().connect({ voiceId: VOICE_ID });

            connection.send("Hello ");
            connection.send("world. ", { flush: true });
            connection.send("Again ", { tryTriggerGeneration: true });
            connection.flush();
            connection.end();

            const messages = await server.waitForMessages(6);
            expect(messages.slice(1)).toEqual([
                { text: "Hello " },
                { text: "world. ", flush: true },
                { text: "Again ", try_trigger_generation: true },
                { text: " ", flush: true },
                { text: "" },
            ]);
        });

        it("ignores empty text, which would otherwise end the stream", async () => {
            connection = await realtime().connect({ voiceId: VOICE_ID });
            connection.send("");
            connection.send("Hi ");

            expect((await server.waitForMessages(2)).slice(1)).toEqual([{ text: "Hi " }]);
        });

        it("still flushes when the last piece of text is empty", async () => {
            connection = await realtime().connect({ voiceId: VOICE_ID });
            connection.send("", { flush: true });

            expect((await server.waitForMessages(2)).slice(1)).toEqual([{ text: " ", flush: true }]);
        });

        it("treats end() after the server closed the connection as a no-op", async () => {
            connection = await realtime().connect({ voiceId: VOICE_ID });
            const closed = next(connection, TextToSpeechRealtimeEvents.CLOSE);
            server.socket?.close(1008, "input_timeout_exceeded");
            await closed;

            expect(() => connection?.end()).not.toThrow();
            expect(() => connection?.send("late ")).toThrow("ended");
        });

        it("refuses to send after end()", async () => {
            connection = await realtime().connect({ voiceId: VOICE_ID });
            connection.end();
            connection.end(); // a second end() is a no-op

            expect(() => connection?.send("late ")).toThrow("ended");
            expect(await server.waitForMessages(2)).toHaveLength(2);
        });
    });

    describe("messages received", () => {
        it("decodes audio chunks with their alignment", async () => {
            connection = await realtime().connect({ voiceId: VOICE_ID, syncAlignment: true });
            const audio = next(connection, TextToSpeechRealtimeEvents.AUDIO);

            await server.send({
                audio: Buffer.from("pcm-bytes").toString("base64"),
                isFinal: null,
                alignment: { chars: ["H", "i"], charStartTimesMs: [0, 50], charDurationsMs: [50, 60] },
                normalizedAlignment: { chars: ["H", "i"], charStartTimesMs: [0, 50], charDurationsMs: [50, 60] },
            });

            expect(await audio).toEqual({
                audio: Buffer.from("pcm-bytes"),
                alignment: { chars: ["H", "i"], charStartTimesMs: [0, 50], charDurationsMs: [50, 60] },
                normalizedAlignment: { chars: ["H", "i"], charStartTimesMs: [0, 50], charDurationsMs: [50, 60] },
            });
        });

        it("accepts snake_case alignment keys as well", async () => {
            connection = await realtime().connect({ voiceId: VOICE_ID });
            const audio = next(connection, TextToSpeechRealtimeEvents.AUDIO);

            await server.send({
                audio: Buffer.from("x").toString("base64"),
                alignment: { chars: ["x"], char_start_times_ms: [0], char_durations_ms: [10] },
            });

            expect(await audio).toMatchObject({
                alignment: { chars: ["x"], charStartTimesMs: [0], charDurationsMs: [10] },
            });
        });

        it("emits FINAL, without an audio chunk, when the server marks the end", async () => {
            connection = await realtime().connect({ voiceId: VOICE_ID });
            const onAudio = jest.fn();
            connection.on(TextToSpeechRealtimeEvents.AUDIO, onAudio);
            const final = next(connection, TextToSpeechRealtimeEvents.FINAL);

            await server.send({ audio: null, isFinal: true });

            await final;
            expect(onAudio).not.toHaveBeenCalled();
        });

        it("reports a server error message on the ERROR event", async () => {
            connection = await realtime().connect({ voiceId: VOICE_ID });
            const error = next(connection, TextToSpeechRealtimeEvents.ERROR);

            const message = {
                message: "Have not received a new text input within the timeout",
                error: "input_timeout_exceeded",
                code: 1008,
            };
            await server.send(message);

            expect(await error).toEqual({
                error: "input_timeout_exceeded",
                message: "Have not received a new text input within the timeout",
                code: 1008,
                raw: message,
            });
        });

        it("logs instead of crashing when nobody listens for errors", async () => {
            const consoleError = jest.spyOn(console, "error").mockImplementation(() => {});
            try {
                connection = await realtime().connect({ voiceId: VOICE_ID });
                const closed = next(connection, TextToSpeechRealtimeEvents.CLOSE);

                await server.send({ error: "quota_exceeded", message: "Quota exceeded" });
                server.socket?.close(1008, "quota");

                expect(await closed).toEqual({ code: 1008, reason: "quota" });
                expect(consoleError).toHaveBeenCalled();
            } finally {
                consoleError.mockRestore();
            }
        });
    });
});
