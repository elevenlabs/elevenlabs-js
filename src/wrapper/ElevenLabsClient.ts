import type { MusicClient as GeneratedMusic } from "../api/resources/music/client/Client";
import { ElevenLabsClient as FernClient } from "../Client";
import type * as core from "../core";
import { ConversationalAi } from "./conversationalAi";
import { Flows } from "./flows";
import { Music } from "./music";
import { SpeechEngineClientWrapper } from "./speech-engine";
import { SpeechToText } from "./speechToText";
import { TextToSpeech } from "./textToSpeech";
import { WebhooksClient } from "./webhooks";
import type { WorkloadIdentityCredentials } from "./wif/credentials";
import { resolveAuth } from "./wif/setup";

export declare namespace ElevenLabsClient {
    interface Options extends FernClient.Options {
        /**
         * Your ElevenLabs API Key. Defaults to the environment
         * variable ELEVENLABS_API_KEY.
         */
        apiKey?: core.Supplier<string>;
        /**
         * Workload identity federation: authenticate with short-lived tokens exchanged from the
         * workload's own ID token instead of an API key. Defaults to the config file named by
         * ELEVENLABS_WIF_CONFIG when neither this, `apiKey` nor ELEVENLABS_API_KEY is set.
         */
        credentials?: WorkloadIdentityCredentials;
    }
}

export class ElevenLabsClient extends FernClient {
    private _customWebhooks: WebhooksClient | undefined;
    private _customMusic: Music | undefined;
    private _customSpeechToText: SpeechToText | undefined;
    private _customTextToSpeech: TextToSpeech | undefined;
    private _customSpeechEngine: SpeechEngineClientWrapper | undefined;
    private _customFlows: Flows | undefined;
    private _customConversationalAi: ConversationalAi | undefined;

    constructor(options: ElevenLabsClient.Options = {}) {
        super(resolveAuth(options));
    }

    public get webhooks(): WebhooksClient {
        if (!this._customWebhooks) {
            this._customWebhooks = new WebhooksClient(this._options);
        }
        return this._customWebhooks;
    }

    public override get music(): GeneratedMusic {
        if (!this._customMusic) {
            this._customMusic = new Music(this._options);
        }
        // Return wrapper Music cast as GeneratedMusic to maintain type compatibility
        // The wrapper has enhanced composeDetailed that returns MultipartResponse
        return this._customMusic as any as GeneratedMusic;
    }

    public get speechToText(): SpeechToText {
        if (!this._customSpeechToText) {
            this._customSpeechToText = new SpeechToText(this._options);
        }
        return this._customSpeechToText;
    }

    public override get textToSpeech(): TextToSpeech {
        if (!this._customTextToSpeech) {
            this._customTextToSpeech = new TextToSpeech(this._options);
        }
        return this._customTextToSpeech;
    }

    // @ts-expect-error — SpeechEngineClientWrapper.get() returns SpeechEngineResource, not HttpResponsePromise<SpeechEngineResponse>
    public override get speechEngine(): SpeechEngineClientWrapper {
        if (!this._customSpeechEngine) {
            this._customSpeechEngine = new SpeechEngineClientWrapper(this._options);
        }
        return this._customSpeechEngine;
    }

    public override get conversationalAi(): ConversationalAi {
        if (!this._customConversationalAi) {
            this._customConversationalAi = new ConversationalAi(this._options);
        }
        return this._customConversationalAi;
    }

    public override get flows(): Flows {
        if (!this._customFlows) {
            this._customFlows = new Flows(this._options);
        }
        return this._customFlows;
    }
}
