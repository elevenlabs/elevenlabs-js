import { ElevenLabsError } from "../errors/ElevenLabsError";
import { isNode, pipeAudio, toAsyncIterable } from "./utils";

export async function stream(audio: ReadableStream<Uint8Array>): Promise<void> {
    if (!isNode()) {
        throw new ElevenLabsError({
            message: "The stream function is only available in a Node.js environment.",
        });
    }

    const { spawn } = await import("node:child_process");

    const mpv = spawn("mpv", ["--no-cache", "--no-terminal", "--", "fd://0"], {
        stdio: ["pipe", "ignore", "pipe"],
    });

    const errorChunks: Buffer[] = [];
    mpv.stderr.on("data", (chunk) => {
        errorChunks.push(chunk);
    });

    return new Promise<void>((resolve, reject) => {
        mpv.on("close", (code) => {
            if (code === 0) {
                resolve();
            } else {
                const error = Buffer.concat(errorChunks).toString();
                reject(
                    new ElevenLabsError({
                        message: `mpv exited with code ${code}. Stderr: ${error}`,
                    }),
                );
            }
        });
        mpv.on("error", (err: NodeJS.ErrnoException) => {
            if (err.code === "ENOENT") {
                reject(
                    new ElevenLabsError({
                        message:
                            "mpv not found, necessary to stream audio.\n" +
                            "On mac you can install it with 'brew install mpv'.\n" +
                            "On linux and windows you can install it from https://mpv.io/",
                        }),
                );
                return;
            }
            reject(new ElevenLabsError({ message: `Failed to start mpv: ${err.message}` }));
        });
        try {
            pipeAudio(toAsyncIterable(audio), mpv.stdin).catch((error) => {
                mpv.kill();
                reject(error);
            });
        } catch (error) {
            mpv.kill();
            reject(error);
        }
    });
}
