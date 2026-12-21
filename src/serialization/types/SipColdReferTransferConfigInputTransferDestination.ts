import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  sipColdReferTransferConfigInputTransferDestinationRequest,
  sipColdReferTransferConfigInputTransferDestinationResponse,
} from '../../api/types/SipColdReferTransferConfigInputTransferDestination';
import type { PhoneDestinationInput as _PhoneDestinationInput } from './PhoneDestinationInput';
import type { PhoneDynamicVariableDestinationInput as _PhoneDynamicVariableDestinationInput } from './PhoneDynamicVariableDestinationInput';
import type { SipUriDestinationInput as _SipUriDestinationInput } from './SipUriDestinationInput';
import type { SipUriDynamicVariableDestinationInput as _SipUriDynamicVariableDestinationInput } from './SipUriDynamicVariableDestinationInput';

export const SipColdReferTransferConfigInputTransferDestination: core.serialization.Schema<
  SipColdReferTransferConfigInputTransferDestination.Raw,
  ElevenLabs.SipColdReferTransferConfigInputTransferDestination
> = sipColdReferTransferConfigInputTransferDestinationResponse;

export declare namespace SipColdReferTransferConfigInputTransferDestination {
  export type Raw =
    | SipColdReferTransferConfigInputTransferDestination.Phone
    | SipColdReferTransferConfigInputTransferDestination.SipUri
    | SipColdReferTransferConfigInputTransferDestination.PhoneDynamicVariable
    | SipColdReferTransferConfigInputTransferDestination.SipUriDynamicVariable;

  export interface Phone extends _PhoneDestinationInput.Raw {
    type: 'phone';
  }
  export interface SipUri extends _SipUriDestinationInput.Raw {
    type: 'sip_uri';
  }
  export interface PhoneDynamicVariable extends _PhoneDynamicVariableDestinationInput.Raw {
    type: 'phone_dynamic_variable';
  }
  export interface SipUriDynamicVariable extends _SipUriDynamicVariableDestinationInput.Raw {
    type: 'sip_uri_dynamic_variable';
  }
}
