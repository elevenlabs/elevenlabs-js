import * as core from '../../core';

export interface SoftTimeoutConfigOverride {
  /** Message to show when the first soft timeout is reached while waiting for LLM response. Supports dynamic variables (e.g., {{system__time}}, {{custom_variable}}). */
  message?: string;
  /** Extra static filler messages for subsequent soft timeouts in the same LLM generation. The first timeout uses `message`. If fewer messages are configured than `max_soft_timeouts_per_generation`, the last configured message is repeated; otherwise a built-in filler is used. */
  additionalSoftTimeoutMessages?: string[];
}
/**
 * zurg schema for the SoftTimeoutConfigOverride model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const softTimeoutConfigOverride: core.serialization.Schema<any, SoftTimeoutConfigOverride> =
  core.serialization.object({
    message: core.serialization.string().optional(),
    additionalSoftTimeoutMessages: core.serialization.property(
      'additional_soft_timeout_messages',
      core.serialization.list(core.serialization.string()).optional(),
    ),
  });
export const softTimeoutConfigOverrideResponse = softTimeoutConfigOverride;
export const softTimeoutConfigOverrideRequest = softTimeoutConfigOverride;
