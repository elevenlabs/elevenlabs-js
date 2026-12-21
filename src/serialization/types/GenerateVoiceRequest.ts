import type * as ElevenLabs from '../../api';
import * as core from '../../core';

export const GenerateVoiceRequest: core.serialization.Schema<
  GenerateVoiceRequest.Raw,
  ElevenLabs.GenerateVoiceRequest
> = core.serialization.unknown();

export declare namespace GenerateVoiceRequest {
  export type Raw = unknown;
}
