import type * as ElevenLabs from '../../../../../api';
import * as core from '../../../../../core';
import { ReceiveTranscription } from '../../../v1SpeechToTextRealtime/types/ReceiveTranscription';

export const SpeechToTextSocketResponse: core.serialization.Schema<
  SpeechToTextSocketResponse.Raw,
  ElevenLabs.speechToText.ReceiveTranscription
> = core.serialization.undiscriminatedUnion([ReceiveTranscription]);

export declare namespace SpeechToTextSocketResponse {
  export type Raw = ReceiveTranscription.Raw;
}
