import type WebSocket from "ws";

export interface SessionResumeTiming {
    initialDelayMs: number;
    maxDelayMs: number;
    maxAttempts: number;
    /** The server keeps a dropped session for 600 s; attempts stop short of that. */
    windowMs: number;
    greetingTimeoutMs: number;
}

export const DEFAULT_SESSION_RESUME_TIMING: SessionResumeTiming = {
    initialDelayMs: 500,
    maxDelayMs: 10_000,
    maxAttempts: 10,
    windowMs: 590_000,
    greetingTimeoutMs: 15_000,
};

/**
 * The server resumes at most about a minute before its latest commit, and commits at
 * least once a minute in manual mode, so three minutes of sent audio covers a resume.
 */
export const MAX_BUFFERED_AUDIO_SECONDS = 180;

/** Resent audio goes out in chunks this long so a replay stays within the server's audio queue. */
const REPLAY_CHUNK_SECONDS = 2;

const COMMIT_TOLERANCE_SECONDS = 0.005;

/** The server ends a session on a commit with less uncommitted audio than this. */
export const MIN_COMMIT_AUDIO_SECONDS = 0.3;

/**
 * @internal
 */
export interface SessionResumeOptions {
    /** Opens a socket to the same URL with the original auth headers plus `headers`. */
    openSocket: (headers: Record<string, string>) => Promise<WebSocket>;
    bytesPerSample: number;
    maxBufferedSeconds?: number;
    timing?: Partial<SessionResumeTiming>;
}

export interface ReplayChunk {
    audio: Buffer;
    sampleRate: number;
    commit: boolean;
}

type BufferEntry =
    | { kind: "audio"; start: number; end: number; audio: Buffer; sampleRate: number }
    | { kind: "commit"; at: number };

/**
 * Audio sent in a session, placed on the session's timeline in seconds, with the
 * points where the client committed, so it can be resent from any position the
 * server resumes at.
 */
export class SentAudioBuffer {
    private entries: BufferEntry[] = [];
    private total = 0;
    private earliest = 0;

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

    public appendAudio(audio: Buffer, sampleRate: number): void {
        if (audio.length === 0) {
            return;
        }
        const end = this.total + audio.length / (this.bytesPerSample * sampleRate);
        this.entries.push({ kind: "audio", start: this.total, end, audio, sampleRate });
        this.total = end;
        this.dropBefore(this.total - this.maxSeconds);
    }

    public appendCommit(): void {
        this.entries.push({ kind: "commit", at: this.total });
    }

    public holds(position: number): boolean {
        return (
            position >= this.earliest - COMMIT_TOLERANCE_SECONDS && position <= this.total + COMMIT_TOLERANCE_SECONDS
        );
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
     */
    public replayFrom(position: number): ReplayChunk[] {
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
            });
            pending = [];
            pendingBytes = 0;
        };

        for (const entry of this.entries) {
            if (entry.kind === "commit") {
                if (entry.at > position + COMMIT_TOLERANCE_SECONDS) {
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
        return chunks;
    }
}

export function reconnectDelayMs(attempt: number, timing: SessionResumeTiming): number {
    const ceiling = Math.min(timing.maxDelayMs, timing.initialDelayMs * 2 ** (attempt - 1));
    return Math.round(ceiling * (0.5 + Math.random() / 2));
}
