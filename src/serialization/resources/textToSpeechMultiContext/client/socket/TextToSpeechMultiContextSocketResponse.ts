import type * as ElevenLabs from '../../../../../api';
import * as core from '../../../../../core';
import { ReceiveMessageMulti } from '../../../v1TextToSpeechVoiceIdMultiStreamInput/types/ReceiveMessageMulti';

export const TextToSpeechMultiContextSocketResponse: core.serialization.Schema<
  TextToSpeechMultiContextSocketResponse.Raw,
  ElevenLabs.textToSpeechMultiContext.ReceiveMessageMulti
> = core.serialization.undiscriminatedUnion([ReceiveMessageMulti]);

export declare namespace TextToSpeechMultiContextSocketResponse {
  export type Raw = ReceiveMessageMulti.Raw;
}
