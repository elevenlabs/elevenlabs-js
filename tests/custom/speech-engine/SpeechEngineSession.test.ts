import { AsyncResource } from "node:async_hooks";
import { EventEmitter } from "node:events";
import WebSocket from "ws";
import { SpeechEngineSession } from "../../../src/wrapper/speech-engine/SpeechEngineSession";
import { SpeechEngine } from "../../../src/wrapper/speech-engine";
import type { TranscriptMessage, WebSocketLike } from "../../../src/wrapper/speech-engine/types";

class MockWebSocket extends EventEmitter implements WebSocketLike {
    readyState: number = WebSocket.OPEN;
    sent: string[] = [];

    send(data: string): void {
        this.sent.push(data);
    }

    close(): void {
        this.readyState = WebSocket.CLOSED;
        this.emit("close", 1000, Buffer.from(""));
    }

    receiveMessage(msg: Record<string, unknown>): void {
        this.emit("message", Buffer.from(JSON.stringify(msg)));
    }

    simulateError(err: Error): void {
        this.emit("error", err);
    }
}

const transcript: TranscriptMessage[] = [
    { role: "agent", content: "how can I help you today?" },
    { role: "user", content: "I need a pizza" },
];

const transcript2: TranscriptMessage[] = [
    { role: "agent", content: "how can I help you today?" },
    { role: "user", content: "I need a pizza" },
    { role: "agent", content: "what size?" },
    { role: "user", content: "large" },
];

describe("SpeechEngineSession", () => {
    let ws: MockWebSocket;
    let session: SpeechEngineSession;

    beforeEach(() => {
        ws = new MockWebSocket();
        session = new SpeechEngineSession(ws);
    });

    // -----------------------------------------------------------------------
    // init event
    // -----------------------------------------------------------------------

    it("emits init with conversation_id", () => {
        const handler = jest.fn();
        session.on(SpeechEngine.INIT, handler);

        ws.receiveMessage({ type: "init", conversation_id: "conv_42" });

        expect(handler).toHaveBeenCalledWith("conv_42");
        expect(session.conversationId).toBe("conv_42");
    });

    // -----------------------------------------------------------------------
    // user_transcript events
    // -----------------------------------------------------------------------

    it("emits user_transcript with conversation history and abort signal", () => {
        const handler = jest.fn();
        session.on(SpeechEngine.USER_TRANSCRIPT, handler);

        ws.receiveMessage({ type: "user_transcript", user_transcript: transcript, event_id: 1 });

        expect(handler).toHaveBeenCalledTimes(1);
        const [received, signal] = handler.mock.calls[0];
        expect(received).toEqual(transcript);
        expect(signal).toBeInstanceOf(AbortSignal);
        expect(signal.aborted).toBe(false);
    });

    it("aborts previous transcript signal when a new transcript arrives", () => {
        const signals: AbortSignal[] = [];
        session.on(SpeechEngine.USER_TRANSCRIPT, (_transcript, signal) => {
            signals.push(signal);
        });

        ws.receiveMessage({ type: "user_transcript", user_transcript: transcript, event_id: 1 });
        ws.receiveMessage({ type: "user_transcript", user_transcript: transcript2, event_id: 2 });

        expect(signals).toHaveLength(2);
        expect(signals[0].aborted).toBe(true);
        expect(signals[1].aborted).toBe(false);
    });

    it("skips duplicate transcripts with the same event_id", () => {
        let callCount = 0;
        session.on(SpeechEngine.USER_TRANSCRIPT, () => { callCount++; });

        ws.receiveMessage({ type: "user_transcript", user_transcript: transcript, event_id: 30 });
        ws.receiveMessage({ type: "user_transcript", user_transcript: transcript, event_id: 30 });
        ws.receiveMessage({ type: "user_transcript", user_transcript: transcript, event_id: 30 });

        expect(callCount).toBe(1);
    });

    it("does not deduplicate transcripts without event_id", () => {
        let callCount = 0;
        session.on(SpeechEngine.USER_TRANSCRIPT, () => { callCount++; });

        ws.receiveMessage({ type: "user_transcript", user_transcript: transcript, event_id: undefined as unknown as number });
        ws.receiveMessage({ type: "user_transcript", user_transcript: transcript2, event_id: undefined as unknown as number });

        expect(callCount).toBe(2);
    });

    // -----------------------------------------------------------------------
    // ping / pong
    // -----------------------------------------------------------------------

    it("auto-responds to ping with pong", () => {
        ws.receiveMessage({ type: "ping" });

        expect(ws.sent).toHaveLength(1);
        expect(JSON.parse(ws.sent[0])).toEqual({ type: "pong" });
    });

    // -----------------------------------------------------------------------
    // close event (user disconnected)
    // -----------------------------------------------------------------------

    it("emits close and aborts current signal on close message", () => {
        const closeHandler = jest.fn();
        session.on(SpeechEngine.CLOSE, closeHandler);

        let capturedSignal: AbortSignal | null = null;
        session.on(SpeechEngine.USER_TRANSCRIPT, (_transcript, signal) => {
            capturedSignal = signal;
        });

        ws.receiveMessage({ type: "user_transcript", user_transcript: transcript, event_id: 1 });
        ws.receiveMessage({ type: "close" });

        expect(closeHandler).toHaveBeenCalledTimes(1);
        expect(capturedSignal!.aborted).toBe(true);
    });

    // -----------------------------------------------------------------------
    // error event (protocol-level)
    // -----------------------------------------------------------------------

    it("emits error on protocol error message", () => {
        const handler = jest.fn();
        session.on(SpeechEngine.ERROR, handler);

        ws.receiveMessage({ type: "error", message: "something went wrong" });

        expect(handler).toHaveBeenCalledTimes(1);
        expect(handler.mock.calls[0][0]).toBeInstanceOf(Error);
        expect(handler.mock.calls[0][0].message).toBe("something went wrong");
    });

    // -----------------------------------------------------------------------
    // WebSocket-level events
    // -----------------------------------------------------------------------

    it("emits disconnected when WebSocket closes", () => {
        const handler = jest.fn();
        session.on(SpeechEngine.DISCONNECTED, handler);

        ws.close();

        expect(handler).toHaveBeenCalledTimes(1);
        expect(session.isOpen).toBe(false);
    });

    it("aborts current signal when WebSocket closes", () => {
        let capturedSignal: AbortSignal | null = null;
        session.on(SpeechEngine.USER_TRANSCRIPT, (_transcript, signal) => {
            capturedSignal = signal;
        });

        ws.receiveMessage({ type: "user_transcript", user_transcript: transcript, event_id: 1 });
        ws.close();

        expect(capturedSignal!.aborted).toBe(true);
    });

    it("emits error on WebSocket error", () => {
        const handler = jest.fn();
        session.on(SpeechEngine.ERROR, handler);

        const err = new Error("connection failed");
        ws.simulateError(err);

        expect(handler).toHaveBeenCalledWith(err);
    });

    it("emits error on malformed JSON", () => {
        const handler = jest.fn();
        session.on(SpeechEngine.ERROR, handler);

        ws.emit("message", Buffer.from("not json"));

        expect(handler).toHaveBeenCalledTimes(1);
        expect(handler.mock.calls[0][0]).toBeInstanceOf(Error);
    });

    it("does not throw on a protocol error when no ERROR listener is attached", () => {
        const logSpy = jest.spyOn(console, "error").mockImplementation(() => {});

        expect(() => ws.receiveMessage({ type: "error", message: "boom from server" })).not.toThrow();
        expect(logSpy).toHaveBeenCalledTimes(1);
        expect(logSpy.mock.calls[0][0]).toBeInstanceOf(Error);
        expect((logSpy.mock.calls[0][0] as Error).message).toBe("boom from server");

        logSpy.mockRestore();
    });

    it("does not throw on malformed JSON when no ERROR listener is attached", () => {
        const logSpy = jest.spyOn(console, "error").mockImplementation(() => {});

        expect(() => ws.emit("message", Buffer.from("not json"))).not.toThrow();
        expect(logSpy).toHaveBeenCalledTimes(1);
        expect(logSpy.mock.calls[0][0]).toBeInstanceOf(Error);

        logSpy.mockRestore();
    });

    it("does not throw on a WebSocket error when no ERROR listener is attached", () => {
        const logSpy = jest.spyOn(console, "error").mockImplementation(() => {});

        expect(() => ws.simulateError(new Error("connection failed"))).not.toThrow();
        expect(logSpy).toHaveBeenCalledTimes(1);
        expect((logSpy.mock.calls[0][0] as Error).message).toBe("connection failed");

        logSpy.mockRestore();
    });

    it("does not reject when a streamed response fails and no ERROR listener is attached", async () => {
        const logSpy = jest.spyOn(console, "error").mockImplementation(() => {});
        ws.receiveMessage({ type: "user_transcript", user_transcript: transcript, event_id: 21 });

        async function* failingStream() {
            yield "hello";
            throw new Error("stream failed");
        }

        await expect(session.sendResponse(failingStream())).resolves.toBeUndefined();
        expect(logSpy).toHaveBeenCalledTimes(1);
        expect((logSpy.mock.calls[0][0] as Error).message).toBe("stream failed");

        logSpy.mockRestore();
    });

    it("silently ignores unknown message types", () => {
        const errorHandler = jest.fn();
        session.on(SpeechEngine.ERROR, errorHandler);

        ws.receiveMessage({ type: "unknown_future_event", data: 123 });

        expect(errorHandler).not.toHaveBeenCalled();
    });

    // -----------------------------------------------------------------------
    // sendResponse (string)
    // -----------------------------------------------------------------------

    it("sends a complete response as agent_response with event_id and is_final", () => {
        ws.receiveMessage({ type: "user_transcript", user_transcript: transcript, event_id: 5 });
        session.sendResponse("The answer is 42");

        expect(ws.sent).toHaveLength(2);
        expect(JSON.parse(ws.sent[0])).toEqual({ type: "agent_response", content: "The answer is 42", event_id: 5, is_final: false });
        expect(JSON.parse(ws.sent[1])).toEqual({ type: "agent_response", content: "", event_id: 5, is_final: true });
    });

    it("throws when sending after close", () => {
        session.close();
        expect(() => session.sendResponse("too late")).toThrow("session is closed");
    });

    // -----------------------------------------------------------------------
    // sendResponse (streaming)
    // -----------------------------------------------------------------------

    it("sends each chunk with is_final:false then an empty terminator with is_final:true", async () => {
        ws.receiveMessage({ type: "user_transcript", user_transcript: transcript, event_id: 3 });

        async function* tokens() {
            yield "Hello";
            yield " world";
        }

        session.sendResponse(tokens());

        await new Promise((r) => setTimeout(r, 10));

        expect(ws.sent).toHaveLength(3);
        expect(JSON.parse(ws.sent[0])).toEqual({ type: "agent_response", content: "Hello", event_id: 3, is_final: false });
        expect(JSON.parse(ws.sent[1])).toEqual({ type: "agent_response", content: " world", event_id: 3, is_final: false });
        expect(JSON.parse(ws.sent[2])).toEqual({ type: "agent_response", content: "", event_id: 3, is_final: true });
    });

    it("stops streaming if session is closed mid-stream", async () => {
        ws.receiveMessage({ type: "user_transcript", user_transcript: transcript, event_id: 7 });

        async function* slowTokens() {
            yield "first";
            yield "second";
            await new Promise((r) => setTimeout(r, 50));
            yield "third";
        }

        session.sendResponse(slowTokens());

        // Let the first two synchronous yields resolve
        await new Promise((r) => setTimeout(r, 10));
        session.close();
        await new Promise((r) => setTimeout(r, 100));

        const sent = ws.sent.map((s) => JSON.parse(s));
        const chunks = sent.filter((m: Record<string, unknown>) => m.type === "agent_response");
        // "first" and "second" are sent immediately; session closes before the
        // 50ms delay resolves, so "third" and the empty terminator are never sent
        expect(chunks).toHaveLength(2);
        expect(chunks[0]).toEqual({ type: "agent_response", content: "first", event_id: 7, is_final: false });
        expect(chunks[1]).toEqual({ type: "agent_response", content: "second", event_id: 7, is_final: false });
    });

    // -----------------------------------------------------------------------
    // sendResponse (LLM stream formats)
    // -----------------------------------------------------------------------

    it("extracts text from OpenAI Responses API stream events", async () => {
        ws.receiveMessage({ type: "user_transcript", user_transcript: transcript, event_id: 10 });

        async function* openaiResponsesStream() {
            yield { type: "response.created", response: {} };
            yield { type: "response.output_text.delta", delta: "Hello" };
            yield { type: "response.output_text.delta", delta: " world" };
            yield { type: "response.output_text.done", text: "Hello world" };
            yield { type: "response.completed", response: {} };
        }

        session.sendResponse(openaiResponsesStream());
        await new Promise((r) => setTimeout(r, 10));

        const sent = ws.sent.map((s) => JSON.parse(s));
        expect(sent).toHaveLength(3);
        expect(sent[0]).toEqual({ type: "agent_response", content: "Hello", event_id: 10, is_final: false });
        expect(sent[1]).toEqual({ type: "agent_response", content: " world", event_id: 10, is_final: false });
        expect(sent[2]).toEqual({ type: "agent_response", content: "", event_id: 10, is_final: true });
    });

    it("extracts text from OpenAI Chat Completions API stream events", async () => {
        ws.receiveMessage({ type: "user_transcript", user_transcript: transcript, event_id: 11 });

        async function* openaiChatStream() {
            yield { choices: [{ delta: { role: "assistant" } }] };
            yield { choices: [{ delta: { content: "Hi" } }] };
            yield { choices: [{ delta: { content: " there" } }] };
            yield { choices: [{ delta: {} }] };
        }

        session.sendResponse(openaiChatStream());
        await new Promise((r) => setTimeout(r, 10));

        const sent = ws.sent.map((s) => JSON.parse(s));
        expect(sent).toHaveLength(3);
        expect(sent[0]).toEqual({ type: "agent_response", content: "Hi", event_id: 11, is_final: false });
        expect(sent[1]).toEqual({ type: "agent_response", content: " there", event_id: 11, is_final: false });
        expect(sent[2]).toEqual({ type: "agent_response", content: "", event_id: 11, is_final: true });
    });

    it("extracts text from Anthropic Messages API stream events", async () => {
        ws.receiveMessage({ type: "user_transcript", user_transcript: transcript, event_id: 12 });

        async function* anthropicStream() {
            yield { type: "message_start", message: {} };
            yield { type: "content_block_start", content_block: { type: "text", text: "" } };
            yield { type: "content_block_delta", delta: { type: "text_delta", text: "Good" } };
            yield { type: "content_block_delta", delta: { type: "text_delta", text: " morning" } };
            yield { type: "content_block_stop" };
            yield { type: "message_stop" };
        }

        session.sendResponse(anthropicStream());
        await new Promise((r) => setTimeout(r, 10));

        const sent = ws.sent.map((s) => JSON.parse(s));
        expect(sent).toHaveLength(3);
        expect(sent[0]).toEqual({ type: "agent_response", content: "Good", event_id: 12, is_final: false });
        expect(sent[1]).toEqual({ type: "agent_response", content: " morning", event_id: 12, is_final: false });
        expect(sent[2]).toEqual({ type: "agent_response", content: "", event_id: 12, is_final: true });
    });

    it("extracts text from Google Gemini API stream events", async () => {
        ws.receiveMessage({ type: "user_transcript", user_transcript: transcript, event_id: 13 });

        async function* geminiStream() {
            yield { candidates: [{ content: { parts: [{ text: "Hey" }], role: "model" } }] };
            yield { candidates: [{ content: { parts: [{ text: " buddy" }], role: "model" } }] };
        }

        session.sendResponse(geminiStream());
        await new Promise((r) => setTimeout(r, 10));

        const sent = ws.sent.map((s) => JSON.parse(s));
        expect(sent).toHaveLength(3);
        expect(sent[0]).toEqual({ type: "agent_response", content: "Hey", event_id: 13, is_final: false });
        expect(sent[1]).toEqual({ type: "agent_response", content: " buddy", event_id: 13, is_final: false });
        expect(sent[2]).toEqual({ type: "agent_response", content: "", event_id: 13, is_final: true });
    });

    it.each([
        [[{ text: "Hello" }, { text: " world" }], "Hello world"],
        [[{ functionCall: { name: "lookup" } }, { text: "Hello" }], "Hello"],
        [[{ text: "Thinking", thought: true }, { text: "Answer", thought: false }], "Answer"],
        [[{ text: "Thinking", thought: true }], ""],
        [[{ text: "" }, { text: null }, { text: "Hello" }], "Hello"],
        [[], ""],
    ])("uses all Gemini answer parts from the first candidate (%j)", async (parts, expected) => {
        ws.receiveMessage({ type: "user_transcript", user_transcript: transcript, event_id: 13 });

        async function* geminiStream() {
            yield {
                candidates: [{ content: { parts } }, { content: { parts: [{ text: "Another candidate" }] } }],
            };
        }

        session.sendResponse(geminiStream());
        await new Promise((r) => setTimeout(r, 10));

        const sent = ws.sent.map((s) => JSON.parse(s));
        expect(sent.map((m) => m.content).join("")).toBe(expected);
        expect(sent.every((m) => m.event_id === 13)).toBe(true);
        expect(sent.map((m) => m.is_final)).toEqual(expected ? [false, true] : [true]);
        expect(sent[sent.length - 1].content).toBe("");
    });

    it("skips Gemini thought chunks that precede the answer", async () => {
        ws.receiveMessage({ type: "user_transcript", user_transcript: transcript, event_id: 13 });

        async function* geminiStream() {
            yield { candidates: [{ content: { parts: [{ text: "Let me think", thought: true }] } }] };
            yield { candidates: [{ content: { parts: [{ text: "Hey" }] } }] };
            yield { candidates: [{ content: { parts: [{ text: " buddy" }] } }] };
        }

        session.sendResponse(geminiStream());
        await new Promise((r) => setTimeout(r, 10));

        const sent = ws.sent.map((s) => JSON.parse(s));
        expect(sent).toEqual([
            { type: "agent_response", content: "Hey", event_id: 13, is_final: false },
            { type: "agent_response", content: " buddy", event_id: 13, is_final: false },
            { type: "agent_response", content: "", event_id: 13, is_final: true },
        ]);
    });

    it("skips unrecognized stream events without breaking", async () => {
        ws.receiveMessage({ type: "user_transcript", user_transcript: transcript, event_id: 14 });

        async function* mixedStream() {
            yield { type: "unknown_event", data: 123 };
            yield { type: "response.output_text.delta", delta: "text" };
            yield 42;
            yield null;
        }

        session.sendResponse(mixedStream() as AsyncIterable<unknown>);
        await new Promise((r) => setTimeout(r, 10));

        const sent = ws.sent.map((s) => JSON.parse(s));
        expect(sent).toHaveLength(2);
        expect(sent[0]).toEqual({ type: "agent_response", content: "text", event_id: 14, is_final: false });
        expect(sent[1]).toEqual({ type: "agent_response", content: "", event_id: 14, is_final: true });
    });

    // -----------------------------------------------------------------------
    // event_id tracking across interrupts
    // -----------------------------------------------------------------------

    it("stamps the correct event_id after an interrupt", () => {
        ws.receiveMessage({ type: "user_transcript", user_transcript: transcript, event_id: 1 });
        session.sendResponse("response to first");

        ws.receiveMessage({ type: "user_transcript", user_transcript: transcript2, event_id: 2 });
        session.sendResponse("response to second");

        // Each sendResponse emits a content chunk + empty terminator = 2 messages each
        expect(ws.sent).toHaveLength(4);
        expect(JSON.parse(ws.sent[0])).toEqual({ type: "agent_response", content: "response to first", event_id: 1, is_final: false });
        expect(JSON.parse(ws.sent[1])).toEqual({ type: "agent_response", content: "", event_id: 1, is_final: true });
        expect(JSON.parse(ws.sent[2])).toEqual({ type: "agent_response", content: "response to second", event_id: 2, is_final: false });
        expect(JSON.parse(ws.sent[3])).toEqual({ type: "agent_response", content: "", event_id: 2, is_final: true });
    });

    // -----------------------------------------------------------------------
    // close()
    // -----------------------------------------------------------------------

    // -----------------------------------------------------------------------
    // Late replies from interrupted handlers
    // -----------------------------------------------------------------------

    describe("when a handler finishes after a newer transcript", () => {
        const replies = () => ws.sent.map((s) => JSON.parse(s)).filter((m) => !m.is_final);
        const settle = () => new Promise((resolve) => setTimeout(resolve, 5));

        /** Interrupts transcript 1 with transcript 2, then lets the first handler go on. */
        const interrupt = async (reply: (event: "first" | "second") => void | Promise<void>) => {
            let releaseFirst!: () => void;
            const firstReady = new Promise<void>((resolve) => {
                releaseFirst = resolve;
            });
            session.on(SpeechEngine.USER_TRANSCRIPT, async (t) => {
                if (t.length === transcript.length) {
                    await firstReady;
                    await reply("first");
                } else {
                    await reply("second");
                }
            });
            ws.receiveMessage({ type: "user_transcript", user_transcript: transcript, event_id: 1 });
            ws.receiveMessage({ type: "user_transcript", user_transcript: transcript2, event_id: 2 });
            releaseFirst();
            await settle();
        };

        it("does not send a string reply as the answer to the newer transcript", async () => {
            await interrupt((which) => session.sendResponse(which));

            expect(replies()).toEqual([{ type: "agent_response", content: "second", event_id: 2, is_final: false }]);
        });

        it("does not send a stream opened after the interruption", async () => {
            async function* words(text: string) {
                yield text;
            }
            await interrupt((which) => session.sendResponse(words(which)));

            expect(replies()).toEqual([{ type: "agent_response", content: "second", event_id: 2, is_final: false }]);
        });

        it("still sends a reply to another session from an interrupted handler", async () => {
            const otherWs = new MockWebSocket();
            const other = new SpeechEngineSession(otherWs);
            otherWs.receiveMessage({ type: "user_transcript", user_transcript: transcript, event_id: 7 });

            await interrupt((which) => (which === "first" ? other.sendResponse("hello") : undefined));

            expect(JSON.parse(otherWs.sent[0])).toMatchObject({ content: "hello", event_id: 7 });
        });

        it("still sends replies from a connection that an earlier, finished handler opened", async () => {
            // A socket opened during the first turn runs its callbacks in that turn's async context from then on.
            let onLlmMessage: ((text: string) => void) | undefined;
            session.on(SpeechEngine.USER_TRANSCRIPT, async () => {
                onLlmMessage ??= AsyncResource.bind((text: string) => void session.sendResponse(text));
            });
            ws.receiveMessage({ type: "user_transcript", user_transcript: transcript, event_id: 1 });
            await settle();
            ws.receiveMessage({ type: "user_transcript", user_transcript: transcript2, event_id: 2 });
            onLlmMessage?.("second");

            expect(replies()).toEqual([{ type: "agent_response", content: "second", event_id: 2, is_final: false }]);
        });

        it("still sends replies from a shared connection once the interrupted handler stops on its signal", async () => {
            // Every reply arrives in the first turn's async context, because that turn opened the connection.
            let onLlmMessage: ((text: string) => void) | undefined;
            session.on(SpeechEngine.USER_TRANSCRIPT, async (_t, signal) => {
                onLlmMessage ??= AsyncResource.bind((text: string) => void session.sendResponse(text));
                await new Promise<void>((_, reject) => {
                    signal.addEventListener("abort", () => reject(signal.reason));
                });
            });
            ws.receiveMessage({ type: "user_transcript", user_transcript: transcript, event_id: 1 });
            ws.receiveMessage({ type: "user_transcript", user_transcript: transcript2, event_id: 2 });
            await settle();
            onLlmMessage?.("second");

            expect(replies()).toEqual([{ type: "agent_response", content: "second", event_id: 2, is_final: false }]);
        });
    });

    it("does not leave an unhandled rejection when an interrupted handler rejects with an abort error", async () => {
        const onError = jest.fn();
        const unhandled = jest.fn();
        process.on("unhandledRejection", unhandled);
        session.on(SpeechEngine.ERROR, onError);
        session.on(SpeechEngine.USER_TRANSCRIPT, (_t, signal) => {
            return new Promise<void>((_, reject) => {
                signal.addEventListener("abort", () => reject(new DOMException("Aborted", "AbortError")));
            });
        });

        ws.receiveMessage({ type: "user_transcript", user_transcript: transcript, event_id: 1 });
        ws.receiveMessage({ type: "user_transcript", user_transcript: transcript2, event_id: 2 });
        await new Promise((resolve) => setTimeout(resolve, 20));
        process.off("unhandledRejection", unhandled);

        expect(unhandled).not.toHaveBeenCalled();
        expect(onError).not.toHaveBeenCalled();
    });

    it("handles an earlier listener's rejection when a later listener throws", async () => {
        const onError = jest.fn();
        const unhandled = jest.fn();
        const last = jest.fn();
        process.on("unhandledRejection", unhandled);
        session.on(SpeechEngine.ERROR, onError);
        session.on(SpeechEngine.USER_TRANSCRIPT, async () => {
            await Promise.resolve();
            throw new Error("rejected");
        });
        session.on(SpeechEngine.USER_TRANSCRIPT, () => {
            throw new Error("thrown");
        });
        session.on(SpeechEngine.USER_TRANSCRIPT, last);

        ws.receiveMessage({ type: "user_transcript", user_transcript: transcript, event_id: 1 });
        await new Promise((resolve) => setTimeout(resolve, 20));
        process.off("unhandledRejection", unhandled);

        expect(unhandled).not.toHaveBeenCalled();
        expect(onError.mock.calls.map(([err]) => err.message)).toEqual(["thrown", "rejected"]);
        // emit() stops at a listener that throws, and so does this.
        expect(last).not.toHaveBeenCalled();
    });

    it("ends the turn when a listener throws", async () => {
        let reply: ((text: string) => void) | undefined;
        session.on(SpeechEngine.ERROR, () => {});
        session.on(SpeechEngine.USER_TRANSCRIPT, () => {
            if (reply) return;
            reply = AsyncResource.bind((text: string) => void session.sendResponse(text));
            throw new Error("thrown");
        });

        ws.receiveMessage({ type: "user_transcript", user_transcript: transcript, event_id: 1 });
        await new Promise((resolve) => setTimeout(resolve, 5));
        ws.receiveMessage({ type: "user_transcript", user_transcript: transcript2, event_id: 2 });
        reply?.("second");

        expect(JSON.parse(ws.sent[0])).toMatchObject({ content: "second", event_id: 2 });
    });

    it("emits error when a transcript handler rejects", async () => {
        const onError = jest.fn();
        session.on(SpeechEngine.ERROR, onError);
        session.on(SpeechEngine.USER_TRANSCRIPT, async () => {
            throw new Error("LLM is down");
        });

        ws.receiveMessage({ type: "user_transcript", user_transcript: transcript, event_id: 1 });
        await new Promise((resolve) => setTimeout(resolve, 5));

        expect(onError).toHaveBeenCalledTimes(1);
        expect(onError.mock.calls[0][0].message).toBe("LLM is down");
    });

    it("calls a once() transcript listener a single time", () => {
        const handler = jest.fn();
        session.once(SpeechEngine.USER_TRANSCRIPT, handler);

        ws.receiveMessage({ type: "user_transcript", user_transcript: transcript, event_id: 1 });
        ws.receiveMessage({ type: "user_transcript", user_transcript: transcript2, event_id: 2 });

        expect(handler).toHaveBeenCalledTimes(1);
    });

    it("close() is idempotent", () => {
        session.close();
        session.close();
        expect(session.isOpen).toBe(false);
    });

    // -----------------------------------------------------------------------
    // Namespace constants
    // -----------------------------------------------------------------------

    it("SpeechEngine namespace constants match expected event strings", () => {
        expect(SpeechEngine.INIT).toBe("init");
        expect(SpeechEngine.USER_TRANSCRIPT).toBe("user_transcript");
        expect(SpeechEngine.CLOSE).toBe("close");
        expect(SpeechEngine.ERROR).toBe("error");
        expect(SpeechEngine.DISCONNECTED).toBe("disconnected");
    });

    it("SpeechEngine.Session is the SpeechEngineSession class", () => {
        expect(SpeechEngine.Session).toBe(SpeechEngineSession);
    });
});
