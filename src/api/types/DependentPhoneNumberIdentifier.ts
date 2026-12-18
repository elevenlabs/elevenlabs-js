import * as core from '../../core';
import { TelephonyProvider, telephonyProvider } from './TelephonyProvider';

export interface DependentPhoneNumberIdentifier {
  phoneNumberId: string;
  phoneNumber: string;
  label: string;
  provider: TelephonyProvider;
}
/**
 * zurg schema for the DependentPhoneNumberIdentifier model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dependentPhoneNumberIdentifier: core.serialization.Schema<
  any,
  DependentPhoneNumberIdentifier
> = core.serialization.object({
  phoneNumberId: core.serialization.property('phone_number_id', core.serialization.string()),
  phoneNumber: core.serialization.property('phone_number', core.serialization.string()),
  label: core.serialization.string(),
  provider: core.serialization.lazy(() => telephonyProvider),
});
export const dependentPhoneNumberIdentifierResponse = dependentPhoneNumberIdentifier;
export const dependentPhoneNumberIdentifierRequest = dependentPhoneNumberIdentifier;
