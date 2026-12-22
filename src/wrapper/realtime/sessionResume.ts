import type WebSocket from "ws";

export interface SessionResumeTiming {
    initialDelayMs: number;
    maxDelayMs: number;
    /** Shared by consecutive drops until the session makes progress again. */
    maxAttempts: number;
    /** The server keeps a dropped session for 600 s. */
    windowMs: number;
    greetingTimeoutMs: number;
    /** A resumed socket that stays up this long counts as progress. */
    stableMs: number;
    /** Resent audio goes out at most this many times faster than real time, which the server's audio queue keeps up with. */
    replaySpeed: number;
}

export const DEFAULT_SESSION_RESUME_TIMING: SessionResumeTiming = {
    initialDelayMs: 500,
    maxDelayMs: 10_000,
    maxAttempts: 15,
    windowMs: 600_000,
    greetingTimeoutMs: 15_000,
    stableMs: 60_000,
    replaySpeed: 8,
};

/**
 * In manual mode the server commits at least once a minute of audio, so audio sent
 * more than this long before a commit arrives is covered by it.
 */
export const COMMIT_LAG_SECONDS = 60;

/** Audio sent through a whole resume window, plus what the server may not have committed before the drop. */
export const MAX_BUFFERED_AUDIO_SECONDS: number = 600 + COMMIT_LAG_SECONDS;

/** Close codes of a connection that went away without the server ending the session. */
export const RESUMABLE_CLOSE_CODES: ReadonlySet<number> = new Set([1001, 1005, 1006, 1011, 1012, 1013, 1014]);

/** Resent audio goes out in chunks this long so a replay stays within the server's audio queue. */
const REPLAY_CHUNK_SECONDS = 2;

const COMMIT_TOLERANCE_SECONDS = 0.005;

/** `sentAt` of audio held to be sent: newer than any commit, so no commit forgets it. */
export const UNSENT: number = Number.POSITIVE_INFINITY;

/** The server ends a session on a commit with less uncommitted audio than this. */
export const MIN_COMMIT_AUDIO_SECONDS = 0.3;

/**
 * @internal
 */
export interface SessionResumeOptions {
    /** Opens a socket to the same URL with the original auth headers plus `headers`. */
    openSocket: (headers: Record<string, string>) => Promise<WebSocket>;
    bytesPerSample: number;
    /** A commit's diarized_transcript follows it by a few seconds, so the session resumes after the last one received. */
    diarize?: boolean;
    maxBufferedSeconds?: number;
    timing?: Partial<SessionResumeTiming>;
}

export interface ReplayChunk {
    audio: Buffer;
    sampleRate: number;
    commit: boolean;
    previousText?: string;
}

type BufferEntry =
    | { kind: "audio"; start: number; end: number; audio: Buffer; sampleRate: number; sentAt: number }
    | { kind: "commit"; at: number; seq: number };

/**
 * Audio sent in a session, placed on the session's timeline in seconds, with the
 * points where the client committed, so it can be resent from any position the
 * server resumes at.
 */
export class SentAudioBuffer {
    private entries: BufferEntry[] = [];
    private total = 0;
    private earliest = 0;
    private commitCount = 0;
    /** Context sent with the session's first audio, which a replay from the start sends again. */
    private previousText: string | undefined;

    constructor(
        private readonly bytesPerSample: number,
        private readonly maxSeconds: number = MAX_BUFFERED_AUDIO_SECONDS,
    ) {}

    public get position(): number {
        return this.total;
    }

    public get start(): number {
        return this.earliest;
    }

    /** Commits appended so far, including ones since forgotten. */
    public get commits(): number {
        return this.commitCount;
    }

    public appendAudio(audio: Buffer, sampleRate: number, sentAt: number = Date.now(), previousText?: string): void {
        if (this.total === 0 && previousText !== undefined) {
            this.previousText = previousText;
        }
        if (audio.length === 0) {
            return;
        }
        const end = this.total + audio.length / (this.bytesPerSample * sampleRate);
        this.entries.push({ kind: "audio", start: this.total, end, audio, sampleRate, sentAt });
        this.total = end;
        this.dropBefore(this.total - this.maxSeconds);
    }

    public appendCommit(): void {
        this.commitCount++;
        this.entries.push({ kind: "commit", at: this.total, seq: this.commitCount });
    }

    public holds(position: number): boolean {
        return (
            position >= this.earliest - COMMIT_TOLERANCE_SECONDS && position <= this.total + COMMIT_TOLERANCE_SECONDS
        );
    }

    /**
     * Called with the time a commit arrived and how much audio had been sent then: forgets
     * audio sent more than {@link COMMIT_LAG_SECONDS} before `now`, which the commit covers.
     * The {@link COMMIT_LAG_SECONDS} of audio before `end` are always kept, for audio sent
     * faster than real time.
     */
    public forgetCommitted(now: number = Date.now(), end: number = this.total): void {
        const cutoff = now - COMMIT_LAG_SECONDS * 1000;
        let position = end - COMMIT_LAG_SECONDS;
        for (const entry of this.entries) {
            if (entry.kind === "audio" && entry.sentAt >= cutoff) {
                position = Math.min(position, entry.start);
                break;
            }
        }
        this.dropBefore(position);
    }

    /** Records that the audio after `position` is to be sent again, so it is kept until it has been. */
    public unsentFrom(position: number): void {
        for (const entry of this.entries) {
            if (entry.kind === "audio" && entry.end > position) {
                entry.sentAt = UNSENT;
            }
        }
    }

    /** Records that the audio between `from` and `to` was sent at `now`. */
    public sentBetween(from: number, to: number, now: number = Date.now()): void {
        for (const entry of this.entries) {
            if (entry.kind !== "audio" || entry.end <= from) {
                continue;
            }
            if (entry.start >= to) {
                break;
            }
            entry.sentAt = now;
        }
    }

    /** Forgets whole chunks that end at or before `position`. */
    public dropBefore(position: number): void {
        let dropped = 0;
        for (const entry of this.entries) {
            const end = entry.kind === "audio" ? entry.end : entry.at;
            if (end > position) {
                break;
            }
            this.earliest = Math.max(this.earliest, end);
            dropped++;
        }
        if (dropped > 0) {
            this.entries.splice(0, dropped);
        }
    }

    /**
     * The audio after `position`, cut at the exact sample, with the client's commits
     * after it. A commit at `position` itself is the one the server resumed after.
     * The server restores context only from commits, so a replay from the start
     * carries the first audio's previous text again.
     *
     * With `afterCommit`, continues a replay that went up to `position` when
     * {@link commits} was `afterCommit`: only commits appended since are included,
     * and no previous text, which goes with a socket's first audio only.
     */
    public replayFrom(position: number, afterCommit?: number): ReplayChunk[] {
        const fromStart = afterCommit === undefined && position <= COMMIT_TOLERANCE_SECONDS;
        const chunks: ReplayChunk[] = [];
        let pending: Buffer[] = [];
        let pendingBytes = 0;
        let pendingRate = 0;

        const flush = (commit: boolean) => {
            if (pendingBytes === 0 && !commit) {
                return;
            }
            chunks.push({
                audio: Buffer.concat(pending, pendingBytes),
                sampleRate: pendingRate,
                commit,
                previousText: chunks.length === 0 && pendingBytes > 0 && fromStart ? this.previousText : undefined,
            });
            pending = [];
            pendingBytes = 0;
        };

        for (const entry of this.entries) {
            if (entry.kind === "commit") {
                if (
                    afterCommit === undefined ? entry.at > position + COMMIT_TOLERANCE_SECONDS : entry.seq > afterCommit
                ) {
                    flush(true);
                }
                continue;
            }
            if (entry.end <= position) {
                continue;
            }
            let audio = entry.audio;
            if (entry.start < position) {
                const offset = Math.round((position - entry.start) * entry.sampleRate) * this.bytesPerSample;
                audio = audio.subarray(Math.min(offset, audio.length));
            }
            if (pendingBytes > 0 && pendingRate !== entry.sampleRate) {
                flush(false);
            }
            pendingRate = entry.sampleRate;
            const maxBytes = Math.max(
                this.bytesPerSample,
                Math.floor(REPLAY_CHUNK_SECONDS * entry.sampleRate) * this.bytesPerSample,
            );
            while (audio.length > 0) {
                const take = Math.min(audio.length, maxBytes - pendingBytes);
                pending.push(audio.subarray(0, take));
                pendingBytes += take;
                audio = audio.subarray(take);
                if (pendingBytes >= maxBytes) {
                    flush(false);
                }
            }
        }
        flush(false);
        if (fromStart && this.previousText !== undefined && !chunks.some((chunk) => chunk.previousText !== undefined)) {
            chunks.unshift({
                audio: Buffer.alloc(0),
                sampleRate: chunks[0]?.sampleRate ?? 0,
                commit: false,
                previousText: this.previousText,
            });
        }
        return chunks;
    }
}

/**
 * Leaves out a resent commit too short for the server to accept, its audio joining
 * the next one. Starts at a commit boundary.
 */
export class ReplayCommitFilter {
    private uncommitted = 0;

    constructor(
        private readonly bytesPerSample: number,
        private readonly fallbackSampleRate: number,
    ) {}

    /** Returns the chunk to send, or undefined when nothing of it is left. */
    public pass(chunk: ReplayChunk): ReplayChunk | undefined {
        const sampleRate = chunk.sampleRate || this.fallbackSampleRate;
        this.uncommitted += chunk.audio.length / (this.bytesPerSample * sampleRate);
        if (!chunk.commit) {
            return { ...chunk, sampleRate };
        }
        if (this.uncommitted >= MIN_COMMIT_AUDIO_SECONDS) {
            this.uncommitted = 0;
            return { ...chunk, sampleRate };
        }
        return chunk.audio.length === 0 ? undefined : { ...chunk, sampleRate, commit: false };
    }
}

export function reconnectDelayMs(attempt: number, timing: SessionResumeTiming): number {
    const ceiling = Math.min(timing.maxDelayMs, timing.initialDelayMs * 2 ** (attempt - 1));
    return Math.round(ceiling * (0.5 + Math.random() / 2));
}
