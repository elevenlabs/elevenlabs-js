import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  endCallToolConfigRequest,
  endCallToolConfigResponse,
} from '../../api/types/EndCallToolConfig';

export const EndCallToolConfig: core.serialization.Schema<
  EndCallToolConfig.Raw,
  ElevenLabs.EndCallToolConfig
> = endCallToolConfigResponse;

export declare namespace EndCallToolConfig {
  export interface Raw {}
}
