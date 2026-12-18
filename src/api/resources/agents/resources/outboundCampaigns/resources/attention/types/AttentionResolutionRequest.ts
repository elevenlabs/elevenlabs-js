import * as core from '../../../../../../../../core';

export interface AttentionResolutionRequest {
  /** How the item was handled. */
  resolution: string;
}
/**
 * zurg schema for the AttentionResolutionRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const attentionResolutionRequest: core.serialization.Schema<
  any,
  AttentionResolutionRequest
> = core.serialization.object({
  resolution: core.serialization.string(),
});
export const attentionResolutionRequestResponse = attentionResolutionRequest;
export const attentionResolutionRequestRequest = attentionResolutionRequest;
