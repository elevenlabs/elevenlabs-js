import * as core from '../../core';
import {
  PhoneDestinationOutput as _PhoneDestinationOutput,
  phoneDestinationOutput,
} from './PhoneDestinationOutput';
import {
  SipUriDestinationOutput as _SipUriDestinationOutput,
  sipUriDestinationOutput,
} from './SipUriDestinationOutput';
import {
  PhoneDynamicVariableDestinationOutput as _PhoneDynamicVariableDestinationOutput,
  phoneDynamicVariableDestinationOutput,
} from './PhoneDynamicVariableDestinationOutput';
import {
  SipUriDynamicVariableDestinationOutput as _SipUriDynamicVariableDestinationOutput,
  sipUriDynamicVariableDestinationOutput,
} from './SipUriDynamicVariableDestinationOutput';

export type SipColdReferTransferConfigOutputTransferDestination =
  | SipColdReferTransferConfigOutputTransferDestination.Phone
  | SipColdReferTransferConfigOutputTransferDestination.SipUri
  | SipColdReferTransferConfigOutputTransferDestination.PhoneDynamicVariable
  | SipColdReferTransferConfigOutputTransferDestination.SipUriDynamicVariable;

export namespace SipColdReferTransferConfigOutputTransferDestination {
  export interface Phone extends _PhoneDestinationOutput {
    type: 'phone';
  }
  export interface SipUri extends _SipUriDestinationOutput {
    type: 'sip_uri';
  }
  export interface PhoneDynamicVariable extends _PhoneDynamicVariableDestinationOutput {
    type: 'phone_dynamic_variable';
  }
  export interface SipUriDynamicVariable extends _SipUriDynamicVariableDestinationOutput {
    type: 'sip_uri_dynamic_variable';
  }
}

export const sipColdReferTransferConfigOutputTransferDestination: core.serialization.Schema<
  any,
  SipColdReferTransferConfigOutputTransferDestination
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  phone: core.serialization.lazyObject(
    () => phoneDestinationOutput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  sip_uri: core.serialization.lazyObject(
    () => sipUriDestinationOutput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  phone_dynamic_variable: core.serialization.lazyObject(
    () =>
      phoneDynamicVariableDestinationOutput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  sip_uri_dynamic_variable: core.serialization.lazyObject(
    () =>
      sipUriDynamicVariableDestinationOutput as unknown as core.serialization.ObjectSchema<
        any,
        any
      >,
  ),
});
export const sipColdReferTransferConfigOutputTransferDestinationResponse =
  sipColdReferTransferConfigOutputTransferDestination;
export const sipColdReferTransferConfigOutputTransferDestinationRequest =
  sipColdReferTransferConfigOutputTransferDestination;
