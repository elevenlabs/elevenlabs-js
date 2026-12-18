import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  sendTextGenerationConfigRequest,
  sendTextGenerationConfigResponse,
} from '../../api/types/SendTextGenerationConfig';

export const SendTextGenerationConfig: core.serialization.Schema<
  SendTextGenerationConfig.Raw,
  ElevenLabs.SendTextGenerationConfig
> = sendTextGenerationConfigResponse;

export declare namespace SendTextGenerationConfig {
  export interface Raw {
    chunk_length_schedule?: number[] | null;
  }
}
