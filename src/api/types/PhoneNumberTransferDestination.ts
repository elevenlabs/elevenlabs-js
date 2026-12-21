import * as core from '../../core';

export interface PhoneNumberTransferDestination {
  phoneNumber: string;
}
/**
 * zurg schema for the PhoneNumberTransferDestination model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const phoneNumberTransferDestination: core.serialization.Schema<
  any,
  PhoneNumberTransferDestination
> = core.serialization.object({
  phoneNumber: core.serialization.property('phone_number', core.serialization.string()),
});
export const phoneNumberTransferDestinationResponse = phoneNumberTransferDestination;
export const phoneNumberTransferDestinationRequest = phoneNumberTransferDestination;
