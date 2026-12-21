import type * as ElevenLabs from '../../api';
import * as core from '../../core';

export const TextToSpeechRequest: core.serialization.Schema<
  TextToSpeechRequest.Raw,
  ElevenLabs.TextToSpeechRequest
> = core.serialization.unknown();

export declare namespace TextToSpeechRequest {
  export type Raw = unknown;
}
