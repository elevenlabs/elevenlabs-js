import * as core from '../../core';

export interface SingleUseTokenResponseModel {
  /** A time bound single use token that expires after 15 minutes. Will be consumed on use. */
  token: string;
}
/**
 * zurg schema for the SingleUseTokenResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const singleUseTokenResponseModel: core.serialization.Schema<
  any,
  SingleUseTokenResponseModel
> = core.serialization.object({
  token: core.serialization.string(),
});
export const singleUseTokenResponseModelResponse = singleUseTokenResponseModel;
export const singleUseTokenResponseModelRequest = singleUseTokenResponseModel;
