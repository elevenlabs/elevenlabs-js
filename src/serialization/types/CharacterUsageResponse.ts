import type * as ElevenLabs from '../../api';
import * as core from '../../core';

export const CharacterUsageResponse: core.serialization.Schema<
  CharacterUsageResponse.Raw,
  ElevenLabs.CharacterUsageResponse
> = core.serialization.unknown();

export declare namespace CharacterUsageResponse {
  export type Raw = unknown;
}
