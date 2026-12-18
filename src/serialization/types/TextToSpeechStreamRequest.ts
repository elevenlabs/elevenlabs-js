import type * as ElevenLabs from '../../api';
import * as core from '../../core';

export const TextToSpeechStreamRequest: core.serialization.Schema<
  TextToSpeechStreamRequest.Raw,
  ElevenLabs.TextToSpeechStreamRequest
> = core.serialization.unknown();

export declare namespace TextToSpeechStreamRequest {
  export type Raw = unknown;
}
