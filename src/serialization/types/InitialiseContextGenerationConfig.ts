import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  initialiseContextGenerationConfigRequest,
  initialiseContextGenerationConfigResponse,
} from '../../api/types/InitialiseContextGenerationConfig';

export const InitialiseContextGenerationConfig: core.serialization.Schema<
  InitialiseContextGenerationConfig.Raw,
  ElevenLabs.InitialiseContextGenerationConfig
> = initialiseContextGenerationConfigResponse;

export declare namespace InitialiseContextGenerationConfig {
  export interface Raw {
    chunk_length_schedule?: number[] | null;
  }
}
