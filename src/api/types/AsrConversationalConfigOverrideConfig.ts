import * as core from '../../core';

export interface AsrConversationalConfigOverrideConfig {
  /** Whether to allow overriding the keywords field. */
  keywords?: boolean;
}
/**
 * zurg schema for the AsrConversationalConfigOverrideConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const asrConversationalConfigOverrideConfig: core.serialization.Schema<
  any,
  AsrConversationalConfigOverrideConfig
> = core.serialization.object({
  keywords: core.serialization.boolean().optional(),
});
export const asrConversationalConfigOverrideConfigResponse = asrConversationalConfigOverrideConfig;
export const asrConversationalConfigOverrideConfigRequest = asrConversationalConfigOverrideConfig;
