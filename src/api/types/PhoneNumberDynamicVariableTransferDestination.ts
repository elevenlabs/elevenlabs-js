import * as core from '../../core';

export interface PhoneNumberDynamicVariableTransferDestination {
  phoneNumber: string;
}
/**
 * zurg schema for the PhoneNumberDynamicVariableTransferDestination model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const phoneNumberDynamicVariableTransferDestination: core.serialization.Schema<
  any,
  PhoneNumberDynamicVariableTransferDestination
> = core.serialization.object({
  phoneNumber: core.serialization.property('phone_number', core.serialization.string()),
});
export const phoneNumberDynamicVariableTransferDestinationResponse =
  phoneNumberDynamicVariableTransferDestination;
export const phoneNumberDynamicVariableTransferDestinationRequest =
  phoneNumberDynamicVariableTransferDestination;
