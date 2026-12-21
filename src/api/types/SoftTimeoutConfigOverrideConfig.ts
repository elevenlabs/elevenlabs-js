import * as core from '../../core';

export interface SoftTimeoutConfigOverrideConfig {
  /** Whether to allow overriding the message field. */
  message?: boolean;
  /** Whether to allow overriding the additional_soft_timeout_messages field. */
  additionalSoftTimeoutMessages?: boolean;
}
/**
 * zurg schema for the SoftTimeoutConfigOverrideConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const softTimeoutConfigOverrideConfig: core.serialization.Schema<
  any,
  SoftTimeoutConfigOverrideConfig
> = core.serialization.object({
  message: core.serialization.boolean().optional(),
  additionalSoftTimeoutMessages: core.serialization.property(
    'additional_soft_timeout_messages',
    core.serialization.boolean().optional(),
  ),
});
export const softTimeoutConfigOverrideConfigResponse = softTimeoutConfigOverrideConfig;
export const softTimeoutConfigOverrideConfigRequest = softTimeoutConfigOverrideConfig;
