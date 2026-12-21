import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  initializeConnectionMultiGenerationConfigRequest,
  initializeConnectionMultiGenerationConfigResponse,
} from '../../api/types/InitializeConnectionMultiGenerationConfig';

export const InitializeConnectionMultiGenerationConfig: core.serialization.Schema<
  InitializeConnectionMultiGenerationConfig.Raw,
  ElevenLabs.InitializeConnectionMultiGenerationConfig
> = initializeConnectionMultiGenerationConfigResponse;

export declare namespace InitializeConnectionMultiGenerationConfig {
  export interface Raw {
    chunk_length_schedule?: number[] | null;
  }
}
