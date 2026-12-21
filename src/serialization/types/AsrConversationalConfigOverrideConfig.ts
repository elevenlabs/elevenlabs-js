import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  asrConversationalConfigOverrideConfigRequest,
  asrConversationalConfigOverrideConfigResponse,
} from '../../api/types/AsrConversationalConfigOverrideConfig';

export const AsrConversationalConfigOverrideConfig: core.serialization.Schema<
  AsrConversationalConfigOverrideConfig.Raw,
  ElevenLabs.AsrConversationalConfigOverrideConfig
> = asrConversationalConfigOverrideConfigResponse;

export declare namespace AsrConversationalConfigOverrideConfig {
  export interface Raw {
    keywords?: boolean | null;
  }
}
