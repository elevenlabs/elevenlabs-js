import * as core from '../../core';
import {
  PhoneNumberTransferDestination as _PhoneNumberTransferDestination,
  phoneNumberTransferDestination,
} from './PhoneNumberTransferDestination';
import {
  SipUriTransferDestination as _SipUriTransferDestination,
  sipUriTransferDestination,
} from './SipUriTransferDestination';
import {
  PhoneNumberDynamicVariableTransferDestination as _PhoneNumberDynamicVariableTransferDestination,
  phoneNumberDynamicVariableTransferDestination,
} from './PhoneNumberDynamicVariableTransferDestination';
import {
  SipUriDynamicVariableTransferDestination as _SipUriDynamicVariableTransferDestination,
  sipUriDynamicVariableTransferDestination,
} from './SipUriDynamicVariableTransferDestination';

export type PhoneNumberTransferTransferDestination =
  | PhoneNumberTransferTransferDestination.Phone
  | PhoneNumberTransferTransferDestination.SipUri
  | PhoneNumberTransferTransferDestination.PhoneDynamicVariable
  | PhoneNumberTransferTransferDestination.SipUriDynamicVariable;

export namespace PhoneNumberTransferTransferDestination {
  export interface Phone extends _PhoneNumberTransferDestination {
    type: 'phone';
  }
  export interface SipUri extends _SipUriTransferDestination {
    type: 'sip_uri';
  }
  export interface PhoneDynamicVariable extends _PhoneNumberDynamicVariableTransferDestination {
    type: 'phone_dynamic_variable';
  }
  export interface SipUriDynamicVariable extends _SipUriDynamicVariableTransferDestination {
    type: 'sip_uri_dynamic_variable';
  }
}

export const phoneNumberTransferTransferDestination: core.serialization.Schema<
  any,
  PhoneNumberTransferTransferDestination
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  phone: core.serialization.lazyObject(
    () => phoneNumberTransferDestination as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  sip_uri: core.serialization.lazyObject(
    () => sipUriTransferDestination as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  phone_dynamic_variable: core.serialization.lazyObject(
    () =>
      phoneNumberDynamicVariableTransferDestination as unknown as core.serialization.ObjectSchema<
        any,
        any
      >,
  ),
  sip_uri_dynamic_variable: core.serialization.lazyObject(
    () =>
      sipUriDynamicVariableTransferDestination as unknown as core.serialization.ObjectSchema<
        any,
        any
      >,
  ),
});
export const phoneNumberTransferTransferDestinationResponse =
  phoneNumberTransferTransferDestination;
export const phoneNumberTransferTransferDestinationRequest = phoneNumberTransferTransferDestination;
