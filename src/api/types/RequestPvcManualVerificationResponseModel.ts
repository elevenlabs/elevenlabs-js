import * as core from '../../core';

export interface RequestPvcManualVerificationResponseModel {
  /** The status of the request PVC manual verification request. If the request was successful, the status will be 'ok'. Otherwise an error message with status 500 will be returned. */
  status: string;
}
/**
 * zurg schema for the RequestPvcManualVerificationResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const requestPvcManualVerificationResponseModel: core.serialization.Schema<
  any,
  RequestPvcManualVerificationResponseModel
> = core.serialization.object({
  status: core.serialization.string(),
});
export const requestPvcManualVerificationResponseModelResponse =
  requestPvcManualVerificationResponseModel;
export const requestPvcManualVerificationResponseModelRequest =
  requestPvcManualVerificationResponseModel;
