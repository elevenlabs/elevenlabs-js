import type * as ElevenLabs from "../api";
import type { SpeechToTextClient } from "../api/resources/speechToText/client/Client";
import { SpeechToTextClient as GeneratedSpeechToText } from "../api/resources/speechToText/client/Client";
import type { SpeechToTextSocket } from "../api/resources/speechToText/client/Socket";
import * as core from "../core";
import { ElevenLabsEnvironment } from "../environments";
import { getWifAuth } from "./wif/auth";

export class SpeechToText extends GeneratedSpeechToText {
    public convert(
        request: ElevenLabs.BodySpeechToTextV1SpeechToTextPost & { webhook: true },
        requestOptions?: SpeechToTextClient.RequestOptions,
    ): core.HttpResponsePromise<ElevenLabs.SpeechToTextWebhookResponseModel>;

    public convert(
        request: ElevenLabs.BodySpeechToTextV1SpeechToTextPost & { useMultiChannel: true },
        requestOptions?: SpeechToTextClient.RequestOptions,
    ): core.HttpResponsePromise<ElevenLabs.MultichannelSpeechToTextResponseModel>;

    public convert(
        request: ElevenLabs.BodySpeechToTextV1SpeechToTextPost,
        requestOptions?: SpeechToTextClient.RequestOptions,
    ): core.HttpResponsePromise<ElevenLabs.SpeechToTextChunkResponseModel>;

    public convert(
        request: ElevenLabs.BodySpeechToTextV1SpeechToTextPost,
        requestOptions?: SpeechToTextClient.RequestOptions,
    ): core.HttpResponsePromise<ElevenLabs.ConvertSpeechToTextResponse> {
        return super.convert(request, requestOptions);
    }

    public override async realtime(args: SpeechToTextSocket.ConnectArgs): Promise<SpeechToTextSocket> {
        // A single-use token authenticates the session on its own, so it takes precedence over WIF.
        const wif = args.token !== undefined ? undefined : getWifAuth(this._options);
        if (wif === undefined) {
            return super.realtime(args);
        }
        const config = this.getResolvedConfig(this.v1SpeechToTextRealtimeConfig);
        const baseUrl =
            (await core.Supplier.get(config.baseUrl)) ??
            (await core.Supplier.get(config.environment)) ??
            ElevenLabsEnvironment.Production;
        const headers = await wif.headers(`${baseUrl}/v1/speech-to-text/realtime`);
        const token = (headers.Authorization as string).slice("Bearer ".length);
        const socket = await super.realtime({ ...args, headers: { ...args.headers, ...headers } });
        // The server accepts the handshake and rejects in-band, so no 401 is ever seen; without this,
        // the next connect would reuse the rejected token until it expires.
        socket.socket.addEventListener("message", (event) => {
            if (typeof event.data === "string" && event.data.includes('"auth_error"')) {
                wif.manager.invalidate(token);
            }
        });
        return socket;
    }
}
