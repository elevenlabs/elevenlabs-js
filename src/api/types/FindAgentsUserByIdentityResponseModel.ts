import * as core from '../../core';

export interface FindAgentsUserByIdentityResponseModel {
  /** ID of the end user the identity belongs to. */
  userId: string;
  /** ID of the identity. */
  identityId: string;
}
/**
 * zurg schema for the FindAgentsUserByIdentityResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const findAgentsUserByIdentityResponseModel: core.serialization.Schema<
  any,
  FindAgentsUserByIdentityResponseModel
> = core.serialization.object({
  userId: core.serialization.property('user_id', core.serialization.string()),
  identityId: core.serialization.property('identity_id', core.serialization.string()),
});
export const findAgentsUserByIdentityResponseModelResponse = findAgentsUserByIdentityResponseModel;
export const findAgentsUserByIdentityResponseModelRequest = findAgentsUserByIdentityResponseModel;
