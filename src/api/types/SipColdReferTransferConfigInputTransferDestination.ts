import * as core from '../../core';
import {
  PhoneDestinationInput as _PhoneDestinationInput,
  phoneDestinationInput,
} from './PhoneDestinationInput';
import {
  SipUriDestinationInput as _SipUriDestinationInput,
  sipUriDestinationInput,
} from './SipUriDestinationInput';
import {
  PhoneDynamicVariableDestinationInput as _PhoneDynamicVariableDestinationInput,
  phoneDynamicVariableDestinationInput,
} from './PhoneDynamicVariableDestinationInput';
import {
  SipUriDynamicVariableDestinationInput as _SipUriDynamicVariableDestinationInput,
  sipUriDynamicVariableDestinationInput,
} from './SipUriDynamicVariableDestinationInput';

export type SipColdReferTransferConfigInputTransferDestination =
  | SipColdReferTransferConfigInputTransferDestination.Phone
  | SipColdReferTransferConfigInputTransferDestination.SipUri
  | SipColdReferTransferConfigInputTransferDestination.PhoneDynamicVariable
  | SipColdReferTransferConfigInputTransferDestination.SipUriDynamicVariable;

export namespace SipColdReferTransferConfigInputTransferDestination {
  export interface Phone extends _PhoneDestinationInput {
    type: 'phone';
  }
  export interface SipUri extends _SipUriDestinationInput {
    type: 'sip_uri';
  }
  export interface PhoneDynamicVariable extends _PhoneDynamicVariableDestinationInput {
    type: 'phone_dynamic_variable';
  }
  export interface SipUriDynamicVariable extends _SipUriDynamicVariableDestinationInput {
    type: 'sip_uri_dynamic_variable';
  }
}

export const sipColdReferTransferConfigInputTransferDestination: core.serialization.Schema<
  any,
  SipColdReferTransferConfigInputTransferDestination
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  phone: core.serialization.lazyObject(
    () => phoneDestinationInput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  sip_uri: core.serialization.lazyObject(
    () => sipUriDestinationInput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  phone_dynamic_variable: core.serialization.lazyObject(
    () =>
      phoneDynamicVariableDestinationInput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  sip_uri_dynamic_variable: core.serialization.lazyObject(
    () =>
      sipUriDynamicVariableDestinationInput as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const sipColdReferTransferConfigInputTransferDestinationResponse =
  sipColdReferTransferConfigInputTransferDestination;
export const sipColdReferTransferConfigInputTransferDestinationRequest =
  sipColdReferTransferConfigInputTransferDestination;
