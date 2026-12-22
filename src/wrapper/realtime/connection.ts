import WebSocket from "ws";
import type { ChildProcess } from "node:child_process";
import { EventEmitter } from "node:events";
import type { AudioFormat, CommitStrategy } from "./scribe";
import {
    DEFAULT_SESSION_RESUME_TIMING,
    RESUMABLE_CLOSE_CODES,
    ReplayCommitFilter,
    SentAudioBuffer,
    UNSENT,
    reconnectDelayMs,
    type SessionResumeOptions,
    type SessionResumeTiming,
} from "./sessionResume";

export interface InputAudioChunk {
    message_type: "input_audio_chunk";
    audio_base_64: string;
    commit: boolean;
    sample_rate: number;
    previous_text?: string;
}

export type WordsItemType = "word" | "spacing";

/**
 * Word-level detail on a committed transcript.
 */
export interface WordsItem {
    text?: string;
    start?: number;
    end?: number;
    type?: WordsItemType;
    speaker_id?: string;
    logprob?: number;
    characters?: string[];
}

/**
 * `"audio_event"` covers non-word sounds such as laughter or footsteps.
 */
export type FinalTranscriptWordsItemType = "word" | "spacing" | "audio_event";

/**
 * A character within a word, with its own timing.
 */
export interface TranscriptCharacter {
    /** The character that was transcribed. */
    text: string;
    /** The start time of the character in seconds. */
    start?: number;
    /** The end time of the character in seconds. */
    end?: number;
}

/**
 * Word-level detail on a final transcript.
 *
 * @remarks
 * This is a richer shape than {@link WordsItem}, which describes committed
 * transcripts: characters carry their own timings, `type` can be an audio
 * event, and the originating channel is reported.
 */
export interface FinalTranscriptWordsItem {
    /** The word or sound that was transcribed. */
    text?: string;
    /** The start time of the word or sound in seconds. */
    start?: number;
    /** The end time of the word or sound in seconds. */
    end?: number;
    type?: FinalTranscriptWordsItemType;
    /** Unique identifier for the speaker of this word. */
    speaker_id?: string;
    /**
     * The log of the probability with which this word was predicted, in the
     * range [-infinity, 0]. Higher values indicate higher confidence.
     */
    logprob?: number;
    /** The characters that make up the word, and their timing information. */
    characters?: TranscriptCharacter[];
    /** The channel this word was spoken on. Null for single-channel transcriptions. */
    channel_index?: number | null;
}

/**
 * Word-level detail on a partial or diarized transcript, with the speaker it is attributed to.
 * Only sent when the diarize option is set.
 */
export interface DiarizedWordsItem {
    /** The word or sound that was transcribed. */
    text: string;
    /** The start time of the word or sound in seconds. */
    start?: number | null;
    /** The end time of the word or sound in seconds. */
    end?: number | null;
    type: FinalTranscriptWordsItemType;
    /** The speaker of this word (speaker_0, speaker_1, ...), null where the speaker is not identified. */
    speaker_id?: string | null;
    /**
     * The log of the probability with which this word was predicted, in the
     * range [-infinity, 0]. Higher values indicate higher confidence.
     */
    logprob: number;
    /** The characters that make up the word, and their timing information. */
    characters?: TranscriptCharacter[] | null;
    /** The channel this word was spoken on. Null for single-channel transcriptions. */
    channel_index?: number | null;
}

/**
 * The session configuration echoed back by the server in the session_started message.
 */
export interface Config {
    /** Sample rate of the audio in Hz. */
    sample_rate?: number;
    audio_format?: AudioFormat;
    /** Language code in ISO 639-1 or ISO 639-3 format. */
    language_code?: string | null;
    /** Strategy for committing transcriptions. */
    commit_strategy?: CommitStrategy;
    /** Silence threshold in seconds. */
    vad_silence_threshold_secs?: number;
    /** Threshold for voice activity detection. */
    vad_threshold?: number;
    /** Minimum speech duration in milliseconds. */
    min_speech_duration_ms?: number;
    /** Minimum silence duration in milliseconds. */
    min_silence_duration_ms?: number;
    /** ID of the model used for transcription. */
    model_id?: string;
    /** False when the session runs in zero retention mode. */
    enable_logging?: boolean;
    /** Whether the session includes word-level timestamps in the committed transcript. */
    include_timestamps?: boolean;
    /** Whether the session includes language detection in the committed transcript. */
    include_language_detection?: boolean;
    /** List of keyterms the model is biased towards. */
    keyterms?: string[];
    /** Whether filler words and disfluencies are removed from the transcript. */
    no_verbatim?: boolean;
}

/**
 * An entity detected within a committed transcript.
 */
export interface DetectedEntity {
    /** The text that was identified as an entity. */
    text: string;
    /** The type of entity detected (e.g. 'credit_card', 'email_address', 'person_name'). */
    entity_type: string;
    /** Start character position in the transcript text. */
    start_char: number;
    /** End character position in the transcript text. */
    end_char: number;
}

export interface SessionStartedMessage {
    message_type: "session_started";
    session_id: string;
    config: Config;
    /**
     * Present when the session can be resumed after a dropped connection.
     * Only sent when the sessionResume option is set.
     */
    resume_token?: string;
}

/**
 * The last transcript the server committed before a dropped connection.
 */
export interface LastCommittedTranscript {
    segment_index: number;
    text: string;
}

/**
 * Sent when a reconnect continues the session after a dropped connection.
 *
 * @remarks
 * Audio from `audio_position_seconds` onwards is resent automatically, and
 * `last_committed_transcript` is delivered as a committed transcript if it had
 * not been received before the drop.
 */
export interface SessionResumedMessage {
    message_type: "session_resumed";
    session_id: string;
    resume_token: string;
    /** Where the resumed session continues, in seconds of session audio. */
    audio_position_seconds: number;
    last_committed_transcript: LastCommittedTranscript | null;
    config: Config;
}

/**
 * Sent when a reconnect could not continue the session. A new session follows,
 * announced by a session_started event; its segment indices start again at 0.
 */
export interface SessionStateResetMessage {
    message_type: "session_state_reset";
    previous_session_id: string;
    reason: string;
}

/**
 * Emitted before each attempt to reconnect a dropped session.
 */
export interface ReconnectingEvent {
    session_id: string;
    /** 1 for the first attempt after a drop. */
    attempt: number;
    /** How long the client waits before this attempt. */
    delay_ms: number;
    /** Close code of the dropped connection. */
    code: number;
    /** Close reason of the dropped connection; empty when it went away without one. */
    reason: string;
}

export interface PartialTranscriptMessage {
    message_type: "partial_transcript";
    text: string;
    /**
     * Draft words with speaker IDs. Only sent when the diarize option is set.
     * Speaker IDs and timestamps may change as more audio is received.
     */
    words?: DiarizedWordsItem[] | null;
}

/**
 * A final transcript for a segment, sent once speech has settled.
 * Unlike a partial transcript this will not change, but the segment is not yet committed.
 */
export interface FinalTranscriptMessage {
    message_type: "final_transcript";
    text: string;
}

/**
 * A delayed final transcript with word-level timestamps and/or the detected language.
 * Only sent when includeTimestamps or includeLanguageDetection is enabled.
 */
export interface FinalTranscriptWithTimestampsMessage {
    message_type: "final_transcript_with_timestamps";
    text: string;
    language_code?: string;
    words?: FinalTranscriptWordsItem[];
}

export interface CommittedTranscriptMessage {
    message_type: "committed_transcript";
    text: string;
    /**
     * Zero-based commit index. Only sent when the diarize option is set; matches the
     * segment_index of the diarized_transcript that follows.
     */
    segment_index?: number | null;
}

export interface CommittedTranscriptWithTimestampsMessage {
    message_type: "committed_transcript_with_timestamps";
    text: string;
    language_code?: string | null;
    words?: WordsItem[] | null;
}

/**
 * Entities detected in a committed transcript.
 * Only sent when the entityDetection option is set.
 */
export interface CommittedTranscriptEntitiesMessage {
    message_type: "committed_transcript_entities";
    /** The committed transcript text the entities were detected in. */
    text: string;
    /** Detected entities. Empty when none were found. */
    entities: DetectedEntity[];
}

/**
 * The edited version of a committed transcript.
 * Only sent when the transcriptEdit option is set.
 */
export interface EditedTranscriptMessage {
    message_type: "edited_transcript";
    /** The committed transcript text the edit instruction was applied to. */
    text: string;
    /** The edited transcript text. If no edits were made it will be identical to the `text` field. */
    edited_text: string;
}

/**
 * The redacted version of a committed transcript.
 * Only sent when the entityRedaction option is set.
 */
export interface RedactedTranscriptMessage {
    message_type: "redacted_transcript";
    /** The committed transcript text the entities were redacted from. */
    text: string;
    /** The committed transcript text with each redacted entity replaced by a marker such as `{NAME_0}`. */
    redacted_text: string;
}

/**
 * A committed transcript's words with their final speakers.
 * Only sent when the diarize option is set, after each committed_transcript and in commit order.
 */
export interface DiarizedTranscriptMessage {
    message_type: "diarized_transcript";
    /** The segment_index of the committed_transcript the words are of. */
    segment_index: number;
    /** The committed transcript text the words are of. */
    text: string;
    /** The words, each with its speaker_id, null where the speaker could not be identified. */
    words: DiarizedWordsItem[];
}

/**
 * Two speaker IDs turned out to be the same person: replace earlier uses of from_speaker_id
 * with to_speaker_id, applying merges in the order received.
 * Only sent when the diarize option is set.
 */
export interface SpeakersMergedMessage {
    message_type: "speakers_merged";
    from_speaker_id: string;
    to_speaker_id: string;
}

/**
 * The full current map of speaker_id to inferred name, sent each time it changes.
 * Only sent when the inferSpeakerNames option is set.
 */
export interface SpeakerNamesMessage {
    message_type: "speaker_names";
    speaker_names: Record<string, string>;
}

export interface ErrorMessage {
    message_type: "error";
    error: string;
}

export interface AuthErrorMessage {
    message_type: "auth_error";
    error: string;
}

export interface QuotaExceededErrorMessage {
    message_type: "quota_exceeded";
    error: string;
}

export interface CommitThrottledErrorMessage {
    message_type: "commit_throttled";
    error: string;
}

export interface TranscriberErrorMessage {
    message_type: "transcriber_error";
    error: string;
}

export interface UnacceptedTermsErrorMessage {
    message_type: "unaccepted_terms";
    error: string;
}

export interface RateLimitedErrorMessage {
    message_type: "rate_limited";
    error: string;
}

export interface InputErrorMessage {
    message_type: "input_error";
    error: string;
}

/**
 * The connection parameters were rejected; the session is closed afterwards.
 */
export interface InvalidRequestErrorMessage {
    message_type: "invalid_request";
    error: string;
}

export interface QueueOverflowErrorMessage {
    message_type: "queue_overflow";
    error: string;
}

export interface ResourceExhaustedErrorMessage {
    message_type: "resource_exhausted";
    error: string;
}

export interface SessionTimeLimitExceededErrorMessage {
    message_type: "session_time_limit_exceeded";
    error: string;
}

export interface ChunkSizeExceededErrorMessage {
    message_type: "chunk_size_exceeded";
    error: string;
}

export interface InsufficientAudioActivityErrorMessage {
    message_type: "insufficient_audio_activity";
    error: string;
}

/**
 * Union type for all server error messages.
 */
export type ServerErrorMessage =
    | ErrorMessage
    | AuthErrorMessage
    | QuotaExceededErrorMessage
    | CommitThrottledErrorMessage
    | TranscriberErrorMessage
    | UnacceptedTermsErrorMessage
    | RateLimitedErrorMessage
    | InputErrorMessage
    | InvalidRequestErrorMessage
    | QueueOverflowErrorMessage
    | ResourceExhaustedErrorMessage
    | SessionTimeLimitExceededErrorMessage
    | ChunkSizeExceededErrorMessage
    | InsufficientAudioActivityErrorMessage;

export type WebSocketMessage =
    | SessionStartedMessage
    | SessionResumedMessage
    | SessionStateResetMessage
    | PartialTranscriptMessage
    | FinalTranscriptMessage
    | FinalTranscriptWithTimestampsMessage
    | CommittedTranscriptMessage
    | CommittedTranscriptWithTimestampsMessage
    | CommittedTranscriptEntitiesMessage
    | EditedTranscriptMessage
    | RedactedTranscriptMessage
    | DiarizedTranscriptMessage
    | SpeakersMergedMessage
    | SpeakerNamesMessage
    | ServerErrorMessage;

/**
 * Union type for all possible error payloads emitted by the ERROR event.
 * Includes server error messages and native WebSocket errors.
 */
export type RealtimeErrorPayload = ServerErrorMessage | Error;

/**
 * Events emitted by the RealtimeConnection.
 */
export enum RealtimeEvents {
    /** Emitted when the session is successfully started */
    SESSION_STARTED = "session_started",
    /** Emitted before each attempt to reconnect a dropped session. Requires the sessionResume option. */
    RECONNECTING = "reconnecting",
    /** Emitted when a dropped session is resumed. Requires the sessionResume option. */
    SESSION_RESUMED = "session_resumed",
    /** Emitted when a dropped session could not be resumed and a new session starts. Requires the sessionResume option. */
    SESSION_STATE_RESET = "session_state_reset",
    /** Emitted when a partial (interim) transcript is available */
    PARTIAL_TRANSCRIPT = "partial_transcript",
    /** Emitted when a final transcript for a segment is available, before it is committed */
    FINAL_TRANSCRIPT = "final_transcript",
    /** Emitted when a delayed final transcript with timestamps and/or detected language is available */
    FINAL_TRANSCRIPT_WITH_TIMESTAMPS = "final_transcript_with_timestamps",
    /** Emitted when a committed transcript is available */
    COMMITTED_TRANSCRIPT = "committed_transcript",
    /** Emitted when a committed transcript with timestamps is available */
    COMMITTED_TRANSCRIPT_WITH_TIMESTAMPS = "committed_transcript_with_timestamps",
    /** Emitted when entities detected in a committed transcript are available */
    COMMITTED_TRANSCRIPT_ENTITIES = "committed_transcript_entities",
    /** Emitted when the edited version of a committed transcript is available */
    EDITED_TRANSCRIPT = "edited_transcript",
    /** Emitted when the redacted version of a committed transcript is available */
    REDACTED_TRANSCRIPT = "redacted_transcript",
    /** Emitted when the final speakers of a committed transcript's words are available */
    DIARIZED_TRANSCRIPT = "diarized_transcript",
    /** Emitted when two speaker IDs turn out to be the same person */
    SPEAKERS_MERGED = "speakers_merged",
    /** Emitted when the inferred speaker names change */
    SPEAKER_NAMES = "speaker_names",
    /** Emitted when an error occurs - can be any error message from the server or a native WebSocket error */
    ERROR = "error",
    /** Emitted when an auth error occurs */
    AUTH_ERROR = "auth_error",
    /** Emitted when a quota exceeded error occurs */
    QUOTA_EXCEEDED = "quota_exceeded",
    /** Emitted when the WebSocket connection is opened */
    OPEN = "open",
    /** Emitted when the WebSocket connection is closed */
    CLOSE = "close",
    /** Emitted when a commit throttled error occurs */
    COMMIT_THROTTLED = "commit_throttled",
    /** Emitted when a transcriber error occurs */
    TRANSCRIBER_ERROR = "transcriber_error",
    /** Emitted when a unaccepted terms error occurs */
    UNACCEPTED_TERMS_ERROR = "unaccepted_terms_error",
    /** Emitted when a rate limited error occurs */
    RATE_LIMITED = "rate_limited",
    /** Emitted when a input error occurs */
    INPUT_ERROR = "input_error",
    /** Emitted when the connection parameters were rejected by the server */
    INVALID_REQUEST = "invalid_request",
    /** Emitted when a queue overflow error occurs */
    QUEUE_OVERFLOW = "queue_overflow",
    /** Emitted when a resource exhausted error occurs */
    RESOURCE_EXHAUSTED = "resource_exhausted",
    /** Emitted when a session time limit exceeded error occurs */
    SESSION_TIME_LIMIT_EXCEEDED = "session_time_limit_exceeded",
    /** Emitted when a chunk size exceeded error occurs */
    CHUNK_SIZE_EXCEEDED = "chunk_size_exceeded",
    /** Emitted when a insufficient audio activity error occurs */
    INSUFFICIENT_AUDIO_ACTIVITY = "insufficient_audio_activity",
}

/**
 * Type-safe event map for RealtimeConnection events.
 */
export interface RealtimeEventMap {
    [RealtimeEvents.SESSION_STARTED]: SessionStartedMessage;
    [RealtimeEvents.RECONNECTING]: ReconnectingEvent;
    [RealtimeEvents.SESSION_RESUMED]: SessionResumedMessage;
    [RealtimeEvents.SESSION_STATE_RESET]: SessionStateResetMessage;
    [RealtimeEvents.PARTIAL_TRANSCRIPT]: PartialTranscriptMessage;
    [RealtimeEvents.FINAL_TRANSCRIPT]: FinalTranscriptMessage;
    [RealtimeEvents.FINAL_TRANSCRIPT_WITH_TIMESTAMPS]: FinalTranscriptWithTimestampsMessage;
    [RealtimeEvents.COMMITTED_TRANSCRIPT]: CommittedTranscriptMessage;
    [RealtimeEvents.COMMITTED_TRANSCRIPT_WITH_TIMESTAMPS]: CommittedTranscriptWithTimestampsMessage;
    [RealtimeEvents.COMMITTED_TRANSCRIPT_ENTITIES]: CommittedTranscriptEntitiesMessage;
    [RealtimeEvents.EDITED_TRANSCRIPT]: EditedTranscriptMessage;
    [RealtimeEvents.REDACTED_TRANSCRIPT]: RedactedTranscriptMessage;
    [RealtimeEvents.DIARIZED_TRANSCRIPT]: DiarizedTranscriptMessage;
    [RealtimeEvents.SPEAKERS_MERGED]: SpeakersMergedMessage;
    [RealtimeEvents.SPEAKER_NAMES]: SpeakerNamesMessage;
    [RealtimeEvents.ERROR]: RealtimeErrorPayload;
    [RealtimeEvents.AUTH_ERROR]: AuthErrorMessage;
    [RealtimeEvents.QUOTA_EXCEEDED]: QuotaExceededErrorMessage;
    [RealtimeEvents.OPEN]: undefined;
    [RealtimeEvents.CLOSE]: undefined;
    [RealtimeEvents.COMMIT_THROTTLED]: CommitThrottledErrorMessage;
    [RealtimeEvents.TRANSCRIBER_ERROR]: TranscriberErrorMessage;
    [RealtimeEvents.UNACCEPTED_TERMS_ERROR]: UnacceptedTermsErrorMessage;
    [RealtimeEvents.RATE_LIMITED]: RateLimitedErrorMessage;
    [RealtimeEvents.INPUT_ERROR]: InputErrorMessage;
    [RealtimeEvents.INVALID_REQUEST]: InvalidRequestErrorMessage;
    [RealtimeEvents.QUEUE_OVERFLOW]: QueueOverflowErrorMessage;
    [RealtimeEvents.RESOURCE_EXHAUSTED]: ResourceExhaustedErrorMessage;
    [RealtimeEvents.SESSION_TIME_LIMIT_EXCEEDED]: SessionTimeLimitExceededErrorMessage;
    [RealtimeEvents.CHUNK_SIZE_EXCEEDED]: ChunkSizeExceededErrorMessage;
    [RealtimeEvents.INSUFFICIENT_AUDIO_ACTIVITY]: InsufficientAudioActivityErrorMessage;
}

/** Whether the socket carries the session, resending or live. */
function connected(resume: ResumeState): boolean {
    return resume.phase === "live" || resume.phase === "replaying";
}

/** The HTTP status a server refused the websocket handshake with, as ws reports it. */
function handshakeStatus(error: Error | undefined): number | undefined {
    const match = error?.message.match(/^Unexpected server response: (\d{3})$/);
    return match ? Number(match[1]) : undefined;
}

function pushBounded<T>(list: T[], item: T, limit: number): void {
    list.push(item);
    if (list.length > limit) {
        list.shift();
    }
}

/** JSON with object keys sorted, so equal messages serialize alike whatever their key order. */
function canonicalJson(value: unknown): string {
    return JSON.stringify(value, (_key, inner: unknown) =>
        inner && typeof inner === "object" && !Array.isArray(inner)
            ? Object.fromEntries(Object.entries(inner).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)))
            : inner,
    );
}

interface ResumeState {
    options: SessionResumeOptions;
    timing: SessionResumeTiming;
    /** Null once the session is known not to be resumable. */
    buffer: SentAudioBuffer | null;
    /** Set while the server holds the session for a reconnect. */
    session?: { id: string; token: string };
    lastSegmentIndex: number;
    lastDiarizedIndex: number;
    /** When each commit still waiting for its diarized_transcript arrived, and how much audio had been sent by then. */
    undiarizedCommits: Map<number, { at: number; end: number }>;
    /** `${segment_index}:${message_type}` of the diarized transcripts already delivered. */
    delivered: Set<string>;
    /** Text of the latest committed_transcripts dropped as repeats, with the follow-up types settled for each. */
    repeatedCommits: Array<{ text: string; settled: Set<string> }>;
    /** {@link canonicalJson} of the latest follow-ups delivered. */
    deliveredFollowUps: string[];
    /** Until a commit goes out after a resume, the server counts audio toward it from the resume position. */
    firstCommitGuard?: ReplayCommitFilter;
    /** Where audio first went unsent because the socket was already going away. */
    heldFrom?: number;
    /** Close once the session continues and held audio has been sent. */
    closeWhenLive: boolean;
    /** While "replaying", audio the caller sends waits behind the resent audio. */
    phase: "live" | "reconnecting" | "awaitingGreeting" | "replaying";
    attempt: number;
    droppedAt: number;
    /** Audio after this went out on no socket before the drop. */
    dropPosition: number;
    /** How far the replay has resent. */
    replayedTo: number;
    dropClose: { code: number; reason: string };
    liveSince: number;
    fresh: boolean;
    resetEmitted: boolean;
    lastError?: Error;
    reconnectTimer?: ReturnType<typeof setTimeout>;
    greetingTimer?: ReturnType<typeof setTimeout>;
    replayTimer?: ReturnType<typeof setTimeout>;
    onLive: Array<() => void>;
}

/**
 * Manages a real-time transcription WebSocket connection.
 *
 * @remarks
 * **Node.js only**: This class uses Node.js-specific WebSocket implementation.
 *
 * @example
 * ```typescript
 * const connection = await client.speechToText.realtime.connect({
 *     modelId: "scribe_v2_realtime",
 *     audioFormat: AudioFormat.PCM_16000,
 *     sampleRate: 16000,
 * });
 *
 * connection.on(RealtimeEvents.SESSION_STARTED, (data) => {
 *     console.log("Session started");
 * });
 *
 * connection.on(RealtimeEvents.PARTIAL_TRANSCRIPT, (data) => {
 *     console.log("Partial:", data.transcript);
 * });
 *
 * connection.on(RealtimeEvents.COMMITTED_TRANSCRIPT, (data) => {
 *     console.log("Final:", data.transcript);
 *     connection.close();
 * });
 *
 * // Send audio data
 * connection.send({ audioBase64: base64String });
 *
 * // Commit and close
 * connection.commit();
  * ```
 */
export class RealtimeConnection {
    private websocket: WebSocket | null = null;
    private eventEmitter: EventEmitter = new EventEmitter();
    private ffmpegProcess: ChildProcess | null = null;
    private currentSampleRate: number = 16000;
    private resume: ResumeState | null = null;
    private closedByClient = false;
    private closeEmitted = false;

    constructor(sampleRate: number) {
        this.currentSampleRate = sampleRate;
    }

    /**
     * @internal
     * Used internally by ScribeRealtime, before the first socket is attached, when
     * the sessionResume option is set.
     */
    public enableSessionResume(options: SessionResumeOptions): void {
        this.resume = {
            options,
            timing: { ...DEFAULT_SESSION_RESUME_TIMING, ...options.timing },
            buffer: new SentAudioBuffer(options.bytesPerSample, options.maxBufferedSeconds),
            lastSegmentIndex: -1,
            lastDiarizedIndex: -1,
            undiarizedCommits: new Map(),
            delivered: new Set(),
            repeatedCommits: [],
            deliveredFollowUps: [],
            phase: "live",
            attempt: 0,
            droppedAt: 0,
            dropPosition: 0,
            replayedTo: 0,
            dropClose: { code: 1006, reason: "" },
            closeWhenLive: false,
            onLive: [],
            liveSince: 0,
            fresh: false,
            resetEmitted: false,
        };
    }

    /**
     * @internal
     * Used internally by ScribeRealtime to attach the WebSocket after connection is created.
     */
    public setWebSocket(websocket: WebSocket): void {
        this.websocket = websocket;

        // If WebSocket is already open, emit OPEN event immediately
        if (this.websocket.readyState === WebSocket.OPEN) {
            this.eventEmitter.emit(RealtimeEvents.OPEN);
        } else {
            // Otherwise, wait for the open event
            this.websocket.on("open", () => {
                this.eventEmitter.emit(RealtimeEvents.OPEN);
            });
        }

        if (this.resume) {
            this.attachResumable(websocket, this.resume);
            return;
        }

        this.websocket.on("message", (event: WebSocket.Data) => {
            this.dispatch(JSON.parse(event.toString()) as WebSocketMessage);
        });

        this.websocket.on("error", (error: Error) => {
            this.eventEmitter.emit(RealtimeEvents.ERROR, error);
        });

        this.websocket.on("close", () => {
            this.eventEmitter.emit(RealtimeEvents.CLOSE);
            this.cleanup();
        });
    }

    private dispatch(data: WebSocketMessage): void {
        switch (data.message_type) {
            case "session_started":
                this.eventEmitter.emit(RealtimeEvents.SESSION_STARTED, data);
                break;
            case "session_resumed":
                this.eventEmitter.emit(RealtimeEvents.SESSION_RESUMED, data);
                break;
            case "session_state_reset":
                this.eventEmitter.emit(RealtimeEvents.SESSION_STATE_RESET, data);
                break;
            case "partial_transcript":
                this.eventEmitter.emit(RealtimeEvents.PARTIAL_TRANSCRIPT, data);
                break;
            case "final_transcript":
                this.eventEmitter.emit(RealtimeEvents.FINAL_TRANSCRIPT, data);
                break;
            case "final_transcript_with_timestamps":
                this.eventEmitter.emit(RealtimeEvents.FINAL_TRANSCRIPT_WITH_TIMESTAMPS, data);
                break;
            case "committed_transcript":
                this.eventEmitter.emit(RealtimeEvents.COMMITTED_TRANSCRIPT, data);
                break;
            case "committed_transcript_with_timestamps":
                this.eventEmitter.emit(RealtimeEvents.COMMITTED_TRANSCRIPT_WITH_TIMESTAMPS, data);
                break;
            case "committed_transcript_entities":
                this.eventEmitter.emit(RealtimeEvents.COMMITTED_TRANSCRIPT_ENTITIES, data);
                break;
            case "edited_transcript":
                this.eventEmitter.emit(RealtimeEvents.EDITED_TRANSCRIPT, data);
                break;
            case "redacted_transcript":
                this.eventEmitter.emit(RealtimeEvents.REDACTED_TRANSCRIPT, data);
                break;
            case "diarized_transcript":
                this.eventEmitter.emit(RealtimeEvents.DIARIZED_TRANSCRIPT, data);
                break;
            case "speakers_merged":
                this.eventEmitter.emit(RealtimeEvents.SPEAKERS_MERGED, data);
                break;
            case "speaker_names":
                this.eventEmitter.emit(RealtimeEvents.SPEAKER_NAMES, data);
                break;
            case "error":
                this.eventEmitter.emit(RealtimeEvents.ERROR, data);
                break;
            case "auth_error":
                this.eventEmitter.emit(RealtimeEvents.AUTH_ERROR, data);
                this.eventEmitter.emit(RealtimeEvents.ERROR, data);
                break;
            case "quota_exceeded":
                this.eventEmitter.emit(RealtimeEvents.QUOTA_EXCEEDED, data);
                this.eventEmitter.emit(RealtimeEvents.ERROR, data);
                break;
            case "commit_throttled":
                this.eventEmitter.emit(RealtimeEvents.COMMIT_THROTTLED, data);
                this.eventEmitter.emit(RealtimeEvents.ERROR, data);
                break;
            case "transcriber_error":
                this.eventEmitter.emit(RealtimeEvents.TRANSCRIBER_ERROR, data);
                this.eventEmitter.emit(RealtimeEvents.ERROR, data);
                break;
            case "unaccepted_terms":
                // The event name keeps its original spelling so existing
                // subscribers are unaffected.
                this.eventEmitter.emit(RealtimeEvents.UNACCEPTED_TERMS_ERROR, data);
                this.eventEmitter.emit(RealtimeEvents.ERROR, data);
                break;
            case "rate_limited":
                this.eventEmitter.emit(RealtimeEvents.RATE_LIMITED, data);
                this.eventEmitter.emit(RealtimeEvents.ERROR, data);
                break;
            case "input_error":
                this.eventEmitter.emit(RealtimeEvents.INPUT_ERROR, data);
                this.eventEmitter.emit(RealtimeEvents.ERROR, data);
                break;
            case "invalid_request":
                this.eventEmitter.emit(RealtimeEvents.INVALID_REQUEST, data);
                this.eventEmitter.emit(RealtimeEvents.ERROR, data);
                break;
            case "queue_overflow":
                this.eventEmitter.emit(RealtimeEvents.QUEUE_OVERFLOW, data);
                this.eventEmitter.emit(RealtimeEvents.ERROR, data);
                break;
            case "resource_exhausted":
                this.eventEmitter.emit(RealtimeEvents.RESOURCE_EXHAUSTED, data);
                this.eventEmitter.emit(RealtimeEvents.ERROR, data);
                break;
            case "session_time_limit_exceeded":
                this.eventEmitter.emit(RealtimeEvents.SESSION_TIME_LIMIT_EXCEEDED, data);
                this.eventEmitter.emit(RealtimeEvents.ERROR, data);
                break;
            case "chunk_size_exceeded":
                this.eventEmitter.emit(RealtimeEvents.CHUNK_SIZE_EXCEEDED, data);
                this.eventEmitter.emit(RealtimeEvents.ERROR, data);
                break;
            case "insufficient_audio_activity":
                this.eventEmitter.emit(RealtimeEvents.INSUFFICIENT_AUDIO_ACTIVITY, data);
                this.eventEmitter.emit(RealtimeEvents.ERROR, data);
                break;
        }
    }

    private attachResumable(websocket: WebSocket, resume: ResumeState): void {
        let errored = false;
        let refusedForNow = false;
        let socketError: Error | undefined;

        websocket.on("message", (event: WebSocket.Data) => {
            if (this.websocket !== websocket) {
                return;
            }
            const data = JSON.parse(event.toString()) as WebSocketMessage;
            if (
                resume.phase === "awaitingGreeting" &&
                (data.message_type === "rate_limited" || data.message_type === "resource_exhausted")
            ) {
                refusedForNow = true;
                resume.lastError = new Error(data.error || data.message_type);
                websocket.close();
                return;
            }
            // Fatal errors are followed by the close; any other message means the session went on.
            // input_error often leaves the session running, and when it does not, the close carries a reason.
            errored = "error" in data && data.message_type !== "input_error";
            if (this.closedByClient) {
                if (connected(resume) && this.onResumableMessage(websocket, data, resume)) {
                    this.dispatch(data);
                }
                return;
            }
            if (this.onResumableMessage(websocket, data, resume)) {
                this.dispatch(data);
            }
            if (resume.closeWhenLive && resume.phase === "live" && !this.closedByClient) {
                this.close();
            }
        });

        // A socket error is always followed by close, which decides whether it is reported.
        websocket.on("error", (error: Error) => {
            socketError = error;
        });

        websocket.on("close", (code: number, reason: Buffer) => {
            if (this.websocket !== websocket) {
                return;
            }
            clearTimeout(resume.greetingTimer);
            if (socketError) {
                resume.lastError = socketError;
            }
            if (refusedForNow && !this.closedByClient && resume.buffer !== null) {
                this.scheduleReconnect(resume);
                return;
            }
            const final = !RESUMABLE_CLOSE_CODES.has(code) || reason.length > 0;
            const status = handshakeStatus(socketError);
            const refused = status !== undefined && status >= 400 && status < 500 && status !== 408 && status !== 429;
            if (refused && resume.phase === "awaitingGreeting") {
                this.finish(this.giveUpError(resume, socketError));
                return;
            }
            if (!this.closedByClient && !errored && !final && resume.buffer !== null && resume.session) {
                this.scheduleReconnect(resume, { code, reason: reason.toString() });
                return;
            }
            this.finish(connected(resume) && !this.closedByClient ? socketError : undefined);
        });
    }

    /** Returns whether the message is dispatched to listeners as it is. */
    private onResumableMessage(websocket: WebSocket, data: WebSocketMessage, resume: ResumeState): boolean {
        switch (data.message_type) {
            case "session_started":
                if (resume.phase === "awaitingGreeting") {
                    return this.startOver(websocket, data, resume);
                }
                this.adoptSession(data, resume);
                return true;
            case "session_resumed":
                if (resume.phase !== "awaitingGreeting") {
                    return true;
                }
                this.continueSession(websocket, data, resume);
                return false;
            case "session_state_reset":
                if (resume.phase === "awaitingGreeting") {
                    resume.resetEmitted = true;
                    resume.fresh = true;
                }
                return true;
            case "committed_transcript": {
                const index = data.segment_index;
                if (typeof index !== "number") {
                    return true;
                }
                if (index <= resume.lastSegmentIndex) {
                    pushBounded(resume.repeatedCommits, { text: data.text, settled: new Set() }, 32);
                    return false;
                }
                resume.lastSegmentIndex = index;
                resume.attempt = 0;
                if (!resume.options.diarize) {
                    resume.buffer?.forgetCommitted();
                } else if (resume.buffer) {
                    resume.undiarizedCommits.set(index, { at: Date.now(), end: resume.buffer.position });
                    if (resume.undiarizedCommits.size > 256) {
                        resume.undiarizedCommits.delete(resume.undiarizedCommits.keys().next().value as number);
                    }
                }
                return true;
            }
            case "diarized_transcript":
                if (!this.firstDelivery(resume, data.segment_index, data.message_type)) {
                    return false;
                }
                this.diarized(resume, data.segment_index);
                return true;
            case "committed_transcript_with_timestamps":
            case "committed_transcript_entities":
            case "edited_transcript":
            case "redacted_transcript":
                return this.isNewFollowUp(resume, data);
            default:
                return true;
        }
    }

    /**
     * Follow-ups of a commit carry no segment_index, can arrive after later commits, and two
     * commits can share their text. The first follow-up of each type after commits the server
     * sent again settles that type for all of them: dropped when it is an exact copy of one
     * already delivered and one of them has its text, delivered otherwise. A repeat can then
     * get through, but a follow-up is never lost to a repeated commit whose follow-ups were
     * not sent again.
     */
    private isNewFollowUp(resume: ResumeState, message: { message_type: string; text: string }): boolean {
        const key = canonicalJson(message);
        const pending = resume.repeatedCommits.filter((commit) => !commit.settled.has(message.message_type));
        for (const commit of pending) {
            commit.settled.add(message.message_type);
        }
        if (resume.deliveredFollowUps.includes(key) && pending.some((commit) => commit.text === message.text)) {
            return false;
        }
        pushBounded(resume.deliveredFollowUps, key, 256);
        return true;
    }

    /** The commit is complete: the session can resume after it, and the audio it covers can go. */
    private diarized(resume: ResumeState, segmentIndex: number): void {
        if (typeof segmentIndex !== "number" || segmentIndex <= resume.lastDiarizedIndex) {
            return;
        }
        resume.lastDiarizedIndex = segmentIndex;
        const commit = resume.undiarizedCommits.get(segmentIndex);
        for (const index of resume.undiarizedCommits.keys()) {
            if (index <= segmentIndex) {
                resume.undiarizedCommits.delete(index);
            }
        }
        if (commit) {
            resume.buffer?.forgetCommitted(commit.at, commit.end);
        }
    }

    private firstDelivery(resume: ResumeState, segmentIndex: number, messageType: string): boolean {
        const key = `${segmentIndex}:${messageType}`;
        if (resume.delivered.has(key)) {
            return false;
        }
        resume.delivered.add(key);
        if (resume.delivered.size > 256) {
            const oldest = resume.delivered.values().next().value;
            if (oldest !== undefined) {
                resume.delivered.delete(oldest);
            }
        }
        return true;
    }

    private adoptSession(data: SessionStartedMessage, resume: ResumeState): void {
        resume.session = data.resume_token ? { id: data.session_id, token: data.resume_token } : undefined;
        resume.lastSegmentIndex = -1;
        resume.lastDiarizedIndex = -1;
        resume.undiarizedCommits.clear();
        resume.delivered.clear();
        resume.repeatedCommits.length = 0;
        resume.deliveredFollowUps.length = 0;
        if (!data.resume_token) {
            resume.buffer = null;
        }
    }

    private continueSession(websocket: WebSocket, data: SessionResumedMessage, resume: ResumeState): void {
        clearTimeout(resume.greetingTimer);
        const buffer = resume.buffer;
        const position = data.audio_position_seconds;
        if (!buffer?.holds(position)) {
            this.deliverLastCommitted(data.last_committed_transcript, resume);
            if (this.closedByClient) {
                return;
            }
            this.websocket = null;
            websocket.close();
            void this.reconnect(resume, true);
            return;
        }
        resume.session = { id: data.session_id, token: data.resume_token };
        buffer.dropBefore(position);
        buffer.unsentFrom(position);
        resume.heldFrom = undefined;
        this.replay(websocket, resume, buffer, position);

        this.eventEmitter.emit(RealtimeEvents.SESSION_RESUMED, data);
        this.deliverLastCommitted(data.last_committed_transcript, resume);
    }

    private deliverLastCommitted(last: LastCommittedTranscript | null, resume: ResumeState): void {
        if (!last || last.segment_index <= resume.lastSegmentIndex) {
            return;
        }
        resume.lastSegmentIndex = last.segment_index;
        const committed: CommittedTranscriptMessage = {
            message_type: "committed_transcript",
            text: last.text,
            segment_index: last.segment_index,
        };
        this.eventEmitter.emit(RealtimeEvents.COMMITTED_TRANSCRIPT, committed);
    }

    /**
     * A reconnect got a new session: audio sent since the drop is carried into it.
     * Returns whether its session_started is dispatched.
     */
    private startOver(websocket: WebSocket, data: SessionStartedMessage, resume: ResumeState): boolean {
        clearTimeout(resume.greetingTimer);
        if (!resume.resetEmitted) {
            const reset: SessionStateResetMessage = {
                message_type: "session_state_reset",
                previous_session_id: resume.session?.id ?? "",
                reason: resume.fresh ? "audio_unavailable" : "not_resumed",
            };
            this.eventEmitter.emit(RealtimeEvents.SESSION_STATE_RESET, reset);
            if (this.closedByClient) {
                return false;
            }
        }
        const carried = resume.buffer?.replayFrom(Math.max(resume.dropPosition, resume.buffer.start)) ?? [];
        const buffer = new SentAudioBuffer(resume.options.bytesPerSample, resume.options.maxBufferedSeconds);
        const filter = new ReplayCommitFilter(resume.options.bytesPerSample, this.currentSampleRate);
        for (const chunk of carried) {
            const kept = filter.pass(chunk);
            if (kept) {
                buffer.appendAudio(kept.audio, kept.sampleRate, UNSENT, kept.previousText);
                if (kept.commit) {
                    buffer.appendCommit();
                }
            }
        }
        this.adoptSession(data, resume);
        // Kept until the carried audio is out, even for a session that cannot be resumed, so audio sent meanwhile follows it.
        resume.buffer = buffer;
        resume.fresh = false;
        resume.resetEmitted = false;
        resume.heldFrom = undefined;
        this.replay(websocket, resume, buffer, 0);
        return true;
    }

    /**
     * Resends the audio after `position`, paced for the server's audio queue, then
     * what the caller sent meanwhile, and goes live once nothing is left.
     */
    private replay(websocket: WebSocket, resume: ResumeState, buffer: SentAudioBuffer, position: number): void {
        resume.phase = "replaying";
        resume.replayedTo = position;
        const bytesPerSample = resume.options.bytesPerSample;
        const filter = new ReplayCommitFilter(bytesPerSample, this.currentSampleRate);
        resume.firstCommitGuard = filter;
        let chunks = buffer.replayFrom(position);
        let sent = { position: buffer.position, commits: buffer.commits };
        const step = (): void => {
            resume.replayTimer = undefined;
            while (this.websocket === websocket && websocket.readyState === WebSocket.OPEN && resume.buffer === buffer) {
                const next = chunks.shift();
                if (next === undefined) {
                    if (buffer.position === sent.position && buffer.commits === sent.commits) {
                        this.goLive(resume);
                        return;
                    }
                    if (!buffer.holds(sent.position)) {
                        this.websocket = null;
                        websocket.close();
                        this.finish(new Error("More audio was sent while resuming than can be kept to resend"));
                        return;
                    }
                    chunks = buffer.replayFrom(sent.position, sent.commits);
                    sent = { position: buffer.position, commits: buffer.commits };
                    continue;
                }
                const chunk = filter.pass(next);
                if (!chunk) {
                    continue;
                }
                const message: InputAudioChunk = {
                    message_type: "input_audio_chunk",
                    audio_base_64: chunk.audio.toString("base64"),
                    commit: chunk.commit,
                    sample_rate: chunk.sampleRate,
                    previous_text: chunk.previousText,
                };
                websocket.send(JSON.stringify(message));
                if (chunk.commit) {
                    resume.firstCommitGuard = undefined;
                }
                const seconds = chunk.audio.length / (bytesPerSample * chunk.sampleRate);
                buffer.sentBetween(resume.replayedTo, resume.replayedTo + seconds);
                resume.replayedTo += seconds;
                const delayMs = (seconds * 1000) / resume.timing.replaySpeed;
                if (delayMs > 0) {
                    resume.replayTimer = setTimeout(step, delayMs);
                    return;
                }
            }
        };
        step();
    }

    private goLive(resume: ResumeState): void {
        resume.phase = "live";
        resume.liveSince = Date.now();
        if (!resume.session) {
            resume.buffer = null;
        }
        for (const listener of resume.onLive.splice(0)) {
            listener();
        }
        if (resume.closeWhenLive && !this.closedByClient) {
            this.close();
        }
    }

    /**
     * Attempts and the resume window are shared by drops that follow each other without
     * progress: a new commit, or a resumed socket that stays up, starts them over.
     */
    private scheduleReconnect(resume: ResumeState, close?: { code: number; reason: string }): void {
        this.websocket = null;
        clearTimeout(resume.replayTimer);
        if (connected(resume)) {
            const now = Date.now();
            if (resume.phase === "live" && now - resume.liveSince >= resume.timing.stableMs) {
                resume.attempt = 0;
            }
            if (resume.attempt === 0) {
                resume.droppedAt = now;
            }
            // With diarize a replay resends commits already delivered, which a new session must not get again.
            resume.dropPosition =
                resume.phase === "live"
                    ? (resume.heldFrom ?? resume.buffer?.position ?? 0)
                    : resume.options.diarize
                      ? Math.max(resume.replayedTo, resume.dropPosition)
                      : resume.replayedTo;
            resume.dropClose = close ?? resume.dropClose;
        }
        resume.phase = "reconnecting";
        resume.attempt += 1;
        const delay = reconnectDelayMs(resume.attempt, resume.timing);
        if (resume.attempt > resume.timing.maxAttempts || Date.now() - resume.droppedAt + delay > resume.timing.windowMs) {
            resume.attempt -= 1;
            this.finish(this.giveUpError(resume, resume.lastError));
            return;
        }
        resume.reconnectTimer = setTimeout(() => void this.reconnect(resume, resume.fresh), delay);
        const event: ReconnectingEvent = {
            session_id: resume.session?.id ?? "",
            attempt: resume.attempt,
            delay_ms: delay,
            ...resume.dropClose,
        };
        this.eventEmitter.emit(RealtimeEvents.RECONNECTING, event);
    }

    private giveUpError(resume: ResumeState, cause: Error | undefined): Error {
        return new Error(
            `Could not resume realtime session ${resume.session?.id ?? ""} after ${resume.attempt} attempts` +
                (cause ? `: ${cause.message}` : ""),
        );
    }

    /** `fresh` starts a new session instead of resuming, for when the audio to resend is gone. */
    private async reconnect(resume: ResumeState, fresh: boolean): Promise<void> {
        resume.reconnectTimer = undefined;
        if (this.closedByClient) {
            return;
        }
        resume.phase = "awaitingGreeting";
        resume.fresh = fresh;
        const session = resume.session;
        const headers: Record<string, string> =
            fresh || !session
                ? {}
                : {
                      "xi-session-id": session.id,
                      "xi-resume-token": session.token,
                      "xi-resume-last-segment-index": String(
                          resume.options.diarize ? resume.lastDiarizedIndex : resume.lastSegmentIndex,
                      ),
                  };
        let websocket: WebSocket;
        try {
            websocket = await resume.options.openSocket(headers);
        } catch (error) {
            resume.lastError = error instanceof Error ? error : new Error(String(error));
            if (!this.closedByClient) {
                this.scheduleReconnect(resume);
            }
            return;
        }
        if (this.closedByClient) {
            websocket.on("error", () => {});
            websocket.terminate();
            return;
        }
        this.websocket = websocket;
        this.attachResumable(websocket, resume);
        resume.greetingTimer = setTimeout(() => {
            if (this.websocket === websocket) {
                websocket.terminate();
            }
        }, resume.timing.greetingTimeoutMs);
    }

    private finish(error?: Error): void {
        if (this.closeEmitted) {
            return;
        }
        this.closeEmitted = true;
        const resume = this.resume;
        if (resume) {
            clearTimeout(resume.reconnectTimer);
            clearTimeout(resume.greetingTimer);
            clearTimeout(resume.replayTimer);
            resume.buffer = null;
            resume.onLive.length = 0;
        }
        this.websocket = null;
        if (error) {
            this.emitError(error);
        }
        this.eventEmitter.emit(RealtimeEvents.CLOSE);
        this.cleanup();
    }

    private emitError(error: Error): void {
        if (this.eventEmitter.listenerCount(RealtimeEvents.ERROR) > 0) {
            this.eventEmitter.emit(RealtimeEvents.ERROR, error);
        } else {
            console.error(error);
        }
    }

    /**
     * @internal
     * Used internally by ScribeRealtime to attach ffmpeg process for cleanup.
     */
    public setFfmpegProcess(ffmpegProcess: ChildProcess): void {
        this.ffmpegProcess = ffmpegProcess;
    }

    /**
     * @internal
     * Used internally by ScribeRealtime to surface a failure that happens after
     * connect() has already resolved, such as ffmpeg being unavailable for URL
     * streaming. Emits the ERROR event when a listener is attached (an unhandled
     * "error" event would throw), logs otherwise, and closes the connection
     * because no audio will arrive.
     */
    public fail(error: Error): void {
        if (this.eventEmitter.listenerCount(RealtimeEvents.ERROR) > 0) {
            this.eventEmitter.emit(RealtimeEvents.ERROR, error);
        } else {
            console.error(error);
        }
        this.close();
    }

    /**
     * Attaches an event listener for the specified event.
     *
     * @param event - The event to listen for (use RealtimeEvents enum)
     * @param listener - The callback function to execute when the event fires
     *
     * @example
     * ```typescript
     * connection.on(RealtimeEvents.SESSION_STARTED, (data) => {
     *     console.log("Session started", data);
     * });
     *
     * connection.on(RealtimeEvents.PARTIAL_TRANSCRIPT, (data) => {
     *     console.log("Partial:", data.transcript);
     * });
     *
     * connection.on(RealtimeEvents.COMMITTED_TRANSCRIPT, (data) => {
     *     console.log("Final:", data.transcript);
     * });
     *
     * connection.on(RealtimeEvents.ERROR, (error) => {
     *     // error can be any error message type or native Error
     *     if ('message_type' in error) {
     *         console.error("Server error:", error.message_type, error.error);
     *     } else {
     *         console.error("WebSocket error:", error.message);
     *     }
     * });
     * ```
     */
    public on<E extends RealtimeEvents>(
        event: E,
        listener: (data: RealtimeEventMap[E]) => void
    ): void {
        this.eventEmitter.on(event, listener);
    }

    /**
     * Removes an event listener for the specified event.
     *
     * @param event - The event to stop listening for
     * @param listener - The callback function to remove
     *
     * @example
     * ```typescript
     * const handler = (data) => console.log(data);
     * connection.on(RealtimeEvents.PARTIAL_TRANSCRIPT, handler);
     *
     * // Later, remove the listener
     * connection.off(RealtimeEvents.PARTIAL_TRANSCRIPT, handler);
     * ```
     */
    public off<E extends RealtimeEvents>(
        event: E,
        listener: (data: RealtimeEventMap[E]) => void
    ): void {
        this.eventEmitter.off(event, listener);
    }

    /**
     * Sends audio data to the transcription service.
     *
     * @param data - Audio data configuration
     * @param data.audioBase64 - Base64-encoded audio data
     * @param data.commit - Whether to commit the transcription after this chunk. You likely want to use connection.commit() instead (default: false)
     * @param data.sampleRate - Sample rate of the audio (default: configured sample rate)
     * @param data.previousText - Send text context to the model. Can only be sent alongside the first audio chunk. If sent in a subsequent chunk, an error will be returned.
     * @throws {Error} If the WebSocket connection is not open
     *
     * @example
     * ```typescript
     * // Send audio chunk without committing
     * connection.send({
     *     audioBase64: base64EncodedAudio,
     * });
     *
     * // Send audio chunk with custom sample rate
     * connection.send({
     *     audioBase64: base64EncodedAudio,
     *     sampleRate: 16000,
     * });
     * ```
     */
    public send(data: { audioBase64: string; commit?: boolean; sampleRate?: number; previousText?: string }): void {
        const sampleRate = data.sampleRate ?? this.currentSampleRate;
        let commit = data.commit ?? false;
        const audio = this.resume?.buffer ? Buffer.from(data.audioBase64, "base64") : undefined;
        if (audio && this.bufferForResume(audio, sampleRate, commit, data.previousText)) {
            return;
        }
        if (!this.websocket || this.websocket.readyState !== WebSocket.OPEN) {
            throw new Error("WebSocket is not connected");
        }
        if (audio) {
            const guarded = this.guardFirstCommit(audio, sampleRate, commit);
            if (guarded === undefined) {
                return;
            }
            commit = guarded;
        }

        const message: InputAudioChunk = {
            message_type: "input_audio_chunk",
            audio_base_64: data.audioBase64,
            commit,
            sample_rate: sampleRate,
            previous_text: data.previousText,
        };

        this.websocket.send(JSON.stringify(message));
    }

    /**
     * Commits the segment, triggering a COMMITTED_TRANSCRIPT event and clearing the buffer.
     * It's recommend to commit often when using CommitStrategy.MANUAL to keep latency low.
     *
     * @throws {Error} If the WebSocket connection is not open
     *
     * @remarks
     * Only needed when using CommitStrategy.MANUAL.
     * When using CommitStrategy.VAD, commits are handled automatically by the server.
     *
     * @example
     * ```typescript
     * // Send all audio chunks
     * for (const chunk of audioChunks) {
     *     connection.send({ audioBase64: chunk });
     * }
     *
     * // Finalize the transcription
     * connection.commit();
     * ```
     */
    public commit(): void {
        const noAudio = Buffer.alloc(0);
        if (this.bufferForResume(noAudio, this.currentSampleRate, true)) {
            return;
        }
        if (!this.websocket || this.websocket.readyState !== WebSocket.OPEN) {
            throw new Error("WebSocket is not connected");
        }
        if (this.guardFirstCommit(noAudio, this.currentSampleRate, true) === undefined) {
            return;
        }

        const message: InputAudioChunk = {
            message_type: "input_audio_chunk",
            audio_base_64: "",
            commit: true,
            sample_rate: this.currentSampleRate,
        };

        this.websocket.send(JSON.stringify(message));
    }

    /**
     * Closes the WebSocket connection and cleans up resources.
     * This will terminate any ongoing transcription and stop ffmpeg processes if running.
     *
     * @remarks
     * After calling close(), this connection cannot be reused.
     * Create a new connection if you need to start transcribing again.
     *
     * @example
     * ```typescript
     * connection.on(RealtimeEvents.COMMITTED_TRANSCRIPT, (data) => {
     *     console.log("Final:", data.transcript);
     *     connection.close();
     * });
     * ```
     */
    public close(): void {
        this.closedByClient = true;
        this.cleanup();
        if (this.websocket) {
            this.websocket.close();
        } else if (this.resume) {
            this.finish();
        }
    }

    /**
     * @internal
     * Used internally by ScribeRealtime when a URL stream ends: closes once audio held
     * for a reconnect has gone out, or right away when nothing is held.
     */
    public closeWhenSent(): void {
        const resume = this.resume;
        const state = this.websocket?.readyState;
        const holding = resume?.phase !== "live" || state === WebSocket.CLOSING || state === WebSocket.CLOSED;
        if (resume?.buffer && !this.closedByClient && holding) {
            resume.closeWhenLive = true;
            return;
        }
        this.close();
    }

    /**
     * @internal
     * Used internally by ScribeRealtime to read a URL stream again once resent audio has gone out.
     */
    public whenLive(listener: () => void): void {
        const resume = this.resume;
        if (resume?.buffer && resume.phase !== "live" && !this.closeEmitted) {
            resume.onLive.push(listener);
            return;
        }
        listener();
    }

    /**
     * Records sent audio while the session can be resumed. Returns true when the
     * audio is held for a reconnect instead of going out now, and false when the
     * caller sends it as usual.
     */
    private bufferForResume(audio: Buffer, sampleRate: number, commit: boolean, previousText?: string): boolean {
        const resume = this.resume;
        const buffer = resume?.buffer;
        if (!resume || !buffer || this.closedByClient) {
            return false;
        }
        const state = this.websocket?.readyState;
        if (!resume.session && state !== WebSocket.OPEN) {
            return false;
        }
        const live = resume.phase === "live";
        if (live && (state === WebSocket.OPEN || state === WebSocket.CONNECTING)) {
            if (state === WebSocket.OPEN) {
                buffer.appendAudio(audio, sampleRate, Date.now(), previousText);
                if (commit) {
                    buffer.appendCommit();
                }
            }
            return false;
        }
        if (live && resume.heldFrom === undefined) {
            resume.heldFrom = buffer.position;
        }
        buffer.appendAudio(audio, sampleRate, UNSENT, previousText);
        if (commit) {
            buffer.appendCommit();
        }
        return true;
    }

    /**
     * The server ends the session on a commit of under 0.3 s of audio, counted on a resumed or
     * reset session from where it continued until a commit goes out there, so a shorter one is
     * held back and its audio counts toward the next. Returns whether to commit, or undefined
     * when nothing is left to send.
     */
    private guardFirstCommit(audio: Buffer, sampleRate: number, commit: boolean): boolean | undefined {
        const resume = this.resume;
        const guard = resume?.session && resume.firstCommitGuard;
        if (!resume || !guard) {
            return commit;
        }
        const kept = guard.pass({ audio, sampleRate, commit });
        if (kept?.commit) {
            resume.firstCommitGuard = undefined;
        }
        return kept?.commit;
    }

    private cleanup(): void {
        if (this.ffmpegProcess) {
            this.ffmpegProcess.kill();
            this.ffmpegProcess = null;
        }
    }
}

