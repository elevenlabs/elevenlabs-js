import type * as ElevenLabs from '../../../../../api';
import * as core from '../../../../../core';
import { ReceiveMessage } from '../../../v1TextToSpeechVoiceIdStreamInput/types/ReceiveMessage';

export const TextToSpeechSocketResponse: core.serialization.Schema<
  TextToSpeechSocketResponse.Raw,
  ElevenLabs.textToSpeech.ReceiveMessage
> = core.serialization.undiscriminatedUnion([ReceiveMessage]);

export declare namespace TextToSpeechSocketResponse {
  export type Raw = ReceiveMessage.Raw;
}
