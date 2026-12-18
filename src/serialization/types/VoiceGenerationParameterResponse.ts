import type * as ElevenLabs from '../../api';
import * as core from '../../core';

export const VoiceGenerationParameterResponse: core.serialization.Schema<
  VoiceGenerationParameterResponse.Raw,
  ElevenLabs.VoiceGenerationParameterResponse
> = core.serialization.unknown();

export declare namespace VoiceGenerationParameterResponse {
  export type Raw = unknown;
}
