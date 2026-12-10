import { ElevenLabsClient, ElevenLabsError } from "../../src";
import * as ElevenLabs from "../../src/api";

const BAD_PROMPT = {
    detail: {
        status: "bad_prompt",
        data: { prompt_suggestion: "Upbeat pop with a driving four-on-the-floor beat" },
    },
};

function clientRespondingWith(respond: () => Response): ElevenLabsClient {
    return new ElevenLabsClient({ apiKey: "test", maxRetries: 0, fetch: (async () => respond()) as typeof fetch });
}

function jsonResponse(status: number, body: unknown): Response {
    return new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
}

function composeDetailedError(client: ElevenLabsClient): Promise<unknown> {
    return client.music.composeDetailed({ prompt: "a song" }).then(
        () => undefined,
        (error: unknown) => error,
    );
}

describe("music.composeDetailed", () => {
    beforeEach(() => {
        jest.spyOn(console, "log").mockImplementation(() => {});
    });

    afterEach(() => {
        jest.restoreAllMocks();
    });

    it("rejects with the same UnprocessableEntityError as compose() on a 422", async () => {
        const client = clientRespondingWith(() => jsonResponse(422, BAD_PROMPT));

        const error = await composeDetailedError(client);

        expect(error).toBeInstanceOf(ElevenLabs.UnprocessableEntityError);
        expect(error).toMatchObject({ statusCode: 422, body: BAD_PROMPT });
        await expect(client.music.compose({ prompt: "a song" })).rejects.toMatchObject({
            statusCode: 422,
            body: BAD_PROMPT,
        });
    });

    it("keeps the status code and raw response of other API errors", async () => {
        const error = await composeDetailedError(
            clientRespondingWith(() => jsonResponse(401, { detail: "Invalid API key" })),
        );

        expect(error).toBeInstanceOf(ElevenLabsError);
        expect(error).toMatchObject({ statusCode: 401, body: { detail: "Invalid API key" } });
        expect((error as ElevenLabsError).rawResponse?.status).toBe(401);
    });

    it("still reports a response that is not valid multipart as a parse failure", async () => {
        const error = await composeDetailedError(clientRespondingWith(() => new Response("not multipart")));

        expect(error).not.toBeInstanceOf(ElevenLabsError);
        expect(error).toMatchObject({
            message: "Failed to parse detailed composition response: Could not find audio part boundary",
        });
    });

    it("parses the metadata, audio and song id of a successful response", async () => {
        const body = [
            "--boundary",
            "Content-Type: application/json",
            "",
            JSON.stringify({ composition_plan: { sections: [] }, song_metadata: { title: "Song" } }),
            "--boundary",
            "Content-Type: audio/mpeg",
            'Content-Disposition: attachment; filename="song.mp3"',
            "",
            "audio-bytes",
            "--boundary--",
            "",
        ].join("\r\n");
        const client = clientRespondingWith(() => new Response(body, { headers: { "song-id": "song_1" } }));

        const response = await client.music.composeDetailed({ prompt: "a song" });

        expect(response.json).toEqual({ compositionPlan: { sections: [] }, songMetadata: { title: "Song" } });
        expect(response.audio.toString()).toBe("audio-bytes");
        expect(response.filename).toBe("song.mp3");
        expect(response.songId).toBe("song_1");
    });
});
