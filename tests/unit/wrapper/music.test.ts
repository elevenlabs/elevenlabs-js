import { describe, it, expect, jest } from "@jest/globals";
import { MusicClient } from "../../../src/api/resources/music/client/Client";
import { Music } from "../../../src/wrapper/music";

function getPublicMethods(proto: object): string[] {
    return Object.getOwnPropertyNames(proto).filter(
        (name) => name !== "constructor" && !name.startsWith("_"),
    );
}

describe("Music wrapper", () => {
    it("exposes all public methods of the generated MusicClient", () => {
        const clientMethods = getPublicMethods(MusicClient.prototype);
        const wrapperMethods = getPublicMethods(Music.prototype);

        const missing = clientMethods.filter((m) => !wrapperMethods.includes(m));
        expect(missing).toEqual([]);
    });
});

describe("Music composeDetailed logging", () => {
    it("prints nothing to stdout when logging is silent", async () => {
        const boundary = "test-boundary";
        const metadata = JSON.stringify({
            composition_plan: { sections: [] },
            song_metadata: {
                title: "Test song",
                description: "A test",
                genres: [],
                languages: ["en"],
                is_explicit: false,
            },
        });
        const body = [
            `--${boundary}`,
            "Content-Type: application/json",
            "",
            metadata,
            `--${boundary}`,
            "Content-Type: audio/mpeg",
            'Content-Disposition: attachment; filename="song.mp3"',
            "",
            "fake-audio-bytes",
            `--${boundary}--`,
            "",
        ].join("\r\n");

        const fetchFn = async () =>
            new Response(body, {
                status: 200,
                headers: { "content-type": `multipart/form-data; boundary=${boundary}` },
            });

        const music = new Music({
            apiKey: "test-api-key",
            logging: { silent: true },
            fetch: fetchFn as typeof fetch,
        });

        const logSpy = jest.spyOn(console, "log").mockImplementation(() => {});
        const warnSpy = jest.spyOn(console, "warn").mockImplementation(() => {});
        try {
            const result = await music.composeDetailed({ prompt: "a test song" });
            expect(result.filename).toBe("song.mp3");
            expect(result.audio.toString()).toBe("fake-audio-bytes");
            expect(logSpy).not.toHaveBeenCalled();
            expect(warnSpy).not.toHaveBeenCalled();
        } finally {
            logSpy.mockRestore();
            warnSpy.mockRestore();
        }
    });
});

