import * as core from '../../core';
import { SoftTimeoutConfigOverride, softTimeoutConfigOverride } from './SoftTimeoutConfigOverride';

export interface TurnConfigOverride {
  /** Configuration for soft timeout functionality. Provides immediate feedback during longer LLM responses. */
  softTimeoutConfig?: SoftTimeoutConfigOverride;
  /** What the agent says when it detects a noisy environment. */
  noisyEnvironmentMessage?: string;
}
/**
 * zurg schema for the TurnConfigOverride model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const turnConfigOverride: core.serialization.Schema<any, TurnConfigOverride> =
  core.serialization.object({
    softTimeoutConfig: core.serialization.property(
      'soft_timeout_config',
      core.serialization.lazy(() => softTimeoutConfigOverride).optional(),
    ),
    noisyEnvironmentMessage: core.serialization.property(
      'noisy_environment_message',
      core.serialization.string().optional(),
    ),
  });
export const turnConfigOverrideResponse = turnConfigOverride;
export const turnConfigOverrideRequest = turnConfigOverride;
