/**
 * Returned by `engine.attach()`. Call `.close()` to stop accepting connections
 * without affecting the HTTP server.
 */
export class SpeechEngineAttachment {
    /**
     * Settles once the engine's `upstream_auth` keys are loaded: rejects if they couldn't be (the error is also
     * logged, so awaiting this is optional). Until then, incoming connections wait for the keys.
     */
    readonly ready: Promise<void>;

    private wss: { close(cb?: (err?: Error) => void): void };
    private httpServer: { removeListener(event: string, listener: (...args: unknown[]) => void): void } | null;
    private upgradeListener: ((...args: unknown[]) => void) | null;
    private stopBackground: () => Promise<void>;

    /** @internal */
    constructor(
        wss: { close(cb?: (err?: Error) => void): void },
        httpServer?: { removeListener(event: string, listener: (...args: unknown[]) => void): void },
        upgradeListener?: (...args: unknown[]) => void,
        background?: { ready: Promise<void>; stop: () => Promise<void> },
    ) {
        this.wss = wss;
        this.httpServer = httpServer ?? null;
        this.upgradeListener = upgradeListener ?? null;
        this.ready = background?.ready ?? Promise.resolve();
        this.stopBackground = background?.stop ?? (() => Promise.resolve());
    }

    /**
     * Stop accepting new connections, remove the upgrade listener from the HTTP
     * server, stop refreshing keys, and close the underlying WebSocket server.
     * Does not affect the HTTP server the attachment was created from.
     */
    async close(): Promise<void> {
        if (this.httpServer && this.upgradeListener) {
            this.httpServer.removeListener("upgrade", this.upgradeListener);
        }
        await this.stopBackground();
        return new Promise((resolve, reject) => {
            this.wss.close((err) => {
                if (err) reject(err);
                else resolve();
            });
        });
    }
}
