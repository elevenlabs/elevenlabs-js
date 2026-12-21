import * as core from '../../core';

export interface CreatePhoneNumberResponseModel {
  /** Phone entity ID */
  phoneNumberId: string;
}
/**
 * zurg schema for the CreatePhoneNumberResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createPhoneNumberResponseModel: core.serialization.Schema<
  any,
  CreatePhoneNumberResponseModel
> = core.serialization.object({
  phoneNumberId: core.serialization.property('phone_number_id', core.serialization.string()),
});
export const createPhoneNumberResponseModelResponse = createPhoneNumberResponseModel;
export const createPhoneNumberResponseModelRequest = createPhoneNumberResponseModel;
