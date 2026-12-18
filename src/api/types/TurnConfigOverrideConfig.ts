import * as core from '../../core';
import {
  SoftTimeoutConfigOverrideConfig,
  softTimeoutConfigOverrideConfig,
} from './SoftTimeoutConfigOverrideConfig';

export interface TurnConfigOverrideConfig {
  softTimeoutConfig?: SoftTimeoutConfigOverrideConfig;
  /** Whether to allow overriding the noisy_environment_message field. */
  noisyEnvironmentMessage?: boolean;
}
/**
 * zurg schema for the TurnConfigOverrideConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const turnConfigOverrideConfig: core.serialization.Schema<any, TurnConfigOverrideConfig> =
  core.serialization.object({
    softTimeoutConfig: core.serialization.property(
      'soft_timeout_config',
      core.serialization.lazy(() => softTimeoutConfigOverrideConfig).optional(),
    ),
    noisyEnvironmentMessage: core.serialization.property(
      'noisy_environment_message',
      core.serialization.boolean().optional(),
    ),
  });
export const turnConfigOverrideConfigResponse = turnConfigOverrideConfig;
export const turnConfigOverrideConfigRequest = turnConfigOverrideConfig;
