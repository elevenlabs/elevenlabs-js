import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  softTimeoutConfigOverrideConfigRequest,
  softTimeoutConfigOverrideConfigResponse,
} from '../../api/types/SoftTimeoutConfigOverrideConfig';

export const SoftTimeoutConfigOverrideConfig: core.serialization.Schema<
  SoftTimeoutConfigOverrideConfig.Raw,
  ElevenLabs.SoftTimeoutConfigOverrideConfig
> = softTimeoutConfigOverrideConfigResponse;

export declare namespace SoftTimeoutConfigOverrideConfig {
  export interface Raw {
    message?: boolean | null;
    additional_soft_timeout_messages?: boolean | null;
  }
}
