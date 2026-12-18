import * as core from '../../../../../../core';

export interface FindAgentsUserByIdentityRequestModel {
  /** Namespace of the identity, e.g. `external` for the `user_id` a conversation initiation webhook or API request gave, or `email`. */
  namespace?: string;
  /** Value of the identity. */
  value: string;
}
/**
 * zurg schema for the FindAgentsUserByIdentityRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const findAgentsUserByIdentityRequestModel: core.serialization.Schema<
  any,
  FindAgentsUserByIdentityRequestModel
> = core.serialization.object({
  namespace: core.serialization.string().optional(),
  value: core.serialization.string(),
});
export const findAgentsUserByIdentityRequestModelResponse = findAgentsUserByIdentityRequestModel;
export const findAgentsUserByIdentityRequestModelRequest = findAgentsUserByIdentityRequestModel;
