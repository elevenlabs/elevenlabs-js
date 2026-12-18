import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  flattenedConfigOverridesRequest,
  flattenedConfigOverridesResponse,
} from '../../api/types/FlattenedConfigOverrides';

export const FlattenedConfigOverrides: core.serialization.Schema<
  FlattenedConfigOverrides.Raw,
  ElevenLabs.FlattenedConfigOverrides
> = flattenedConfigOverridesResponse;

export declare namespace FlattenedConfigOverrides {
  export interface Raw {
    language?: string | null;
    first_message?: string | null;
    prompt?: string | null;
    voice_id?: string | null;
  }
}
