import * as core from '../../core';

export interface SipTrunkCredentialsRequestModel {
  /** SIP trunk username */
  username: string;
  /** SIP trunk password - if not specified, then remain unchanged */
  password?: string;
}
/**
 * zurg schema for the SipTrunkCredentialsRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const sipTrunkCredentialsRequestModel: core.serialization.Schema<
  any,
  SipTrunkCredentialsRequestModel
> = core.serialization.object({
  username: core.serialization.string(),
  password: core.serialization.string().optional(),
});
export const sipTrunkCredentialsRequestModelResponse = sipTrunkCredentialsRequestModel;
export const sipTrunkCredentialsRequestModelRequest = sipTrunkCredentialsRequestModel;
