import * as core from '../../core';

export interface AsrConversationalConfigOverride {
  /** Keywords to boost prediction probability for */
  keywords?: string[];
}
/**
 * zurg schema for the AsrConversationalConfigOverride model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const asrConversationalConfigOverride: core.serialization.Schema<
  any,
  AsrConversationalConfigOverride
> = core.serialization.object({
  keywords: core.serialization.list(core.serialization.string()).optional(),
});
export const asrConversationalConfigOverrideResponse = asrConversationalConfigOverride;
export const asrConversationalConfigOverrideRequest = asrConversationalConfigOverride;
