import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  skipTurnToolConfigRequest,
  skipTurnToolConfigResponse,
} from '../../api/types/SkipTurnToolConfig';

export const SkipTurnToolConfig: core.serialization.Schema<
  SkipTurnToolConfig.Raw,
  ElevenLabs.SkipTurnToolConfig
> = skipTurnToolConfigResponse;

export declare namespace SkipTurnToolConfig {
  export interface Raw {
    wait_timeout_secs?: number | null;
  }
}
