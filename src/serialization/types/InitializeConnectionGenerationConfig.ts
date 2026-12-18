import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  initializeConnectionGenerationConfigRequest,
  initializeConnectionGenerationConfigResponse,
} from '../../api/types/InitializeConnectionGenerationConfig';

export const InitializeConnectionGenerationConfig: core.serialization.Schema<
  InitializeConnectionGenerationConfig.Raw,
  ElevenLabs.InitializeConnectionGenerationConfig
> = initializeConnectionGenerationConfigResponse;

export declare namespace InitializeConnectionGenerationConfig {
  export interface Raw {
    chunk_length_schedule?: number[] | null;
  }
}
