import { TextToSpeechClient as GeneratedTextToSpeech } from "../api/resources/textToSpeech/client/Client";
import { TextToSpeechRealtime } from "./realtime/textToSpeech";

export class TextToSpeech extends GeneratedTextToSpeech {
    private _realtime: TextToSpeechRealtime | undefined;

    /**
     * Realtime text-to-speech over a WebSocket: send text as it becomes available
     * and receive audio as it is generated.
     *
     * @remarks
     * **Node.js only**.
     */
    public get realtime(): TextToSpeechRealtime {
        if (!this._realtime) {
            this._realtime = new TextToSpeechRealtime(this._options);
        }
        return this._realtime;
    }
}
