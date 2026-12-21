import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  turnConfigOverrideConfigRequest,
  turnConfigOverrideConfigResponse,
} from '../../api/types/TurnConfigOverrideConfig';
import type { SoftTimeoutConfigOverrideConfig } from './SoftTimeoutConfigOverrideConfig';

export const TurnConfigOverrideConfig: core.serialization.Schema<
  TurnConfigOverrideConfig.Raw,
  ElevenLabs.TurnConfigOverrideConfig
> = turnConfigOverrideConfigResponse;

export declare namespace TurnConfigOverrideConfig {
  export interface Raw {
    soft_timeout_config?: SoftTimeoutConfigOverrideConfig.Raw | null;
    noisy_environment_message?: boolean | null;
  }
}
