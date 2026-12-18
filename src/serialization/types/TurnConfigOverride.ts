import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  turnConfigOverrideRequest,
  turnConfigOverrideResponse,
} from '../../api/types/TurnConfigOverride';
import type { SoftTimeoutConfigOverride } from './SoftTimeoutConfigOverride';

export const TurnConfigOverride: core.serialization.Schema<
  TurnConfigOverride.Raw,
  ElevenLabs.TurnConfigOverride
> = turnConfigOverrideResponse;

export declare namespace TurnConfigOverride {
  export interface Raw {
    soft_timeout_config?: SoftTimeoutConfigOverride.Raw | null;
    noisy_environment_message?: string | null;
  }
}
