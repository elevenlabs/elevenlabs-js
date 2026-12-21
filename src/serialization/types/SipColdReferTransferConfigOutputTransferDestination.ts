import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  sipColdReferTransferConfigOutputTransferDestinationRequest,
  sipColdReferTransferConfigOutputTransferDestinationResponse,
} from '../../api/types/SipColdReferTransferConfigOutputTransferDestination';
import type { PhoneDestinationOutput as _PhoneDestinationOutput } from './PhoneDestinationOutput';
import type { PhoneDynamicVariableDestinationOutput as _PhoneDynamicVariableDestinationOutput } from './PhoneDynamicVariableDestinationOutput';
import type { SipUriDestinationOutput as _SipUriDestinationOutput } from './SipUriDestinationOutput';
import type { SipUriDynamicVariableDestinationOutput as _SipUriDynamicVariableDestinationOutput } from './SipUriDynamicVariableDestinationOutput';

export const SipColdReferTransferConfigOutputTransferDestination: core.serialization.Schema<
  SipColdReferTransferConfigOutputTransferDestination.Raw,
  ElevenLabs.SipColdReferTransferConfigOutputTransferDestination
> = sipColdReferTransferConfigOutputTransferDestinationResponse;

export declare namespace SipColdReferTransferConfigOutputTransferDestination {
  export type Raw =
    | SipColdReferTransferConfigOutputTransferDestination.Phone
    | SipColdReferTransferConfigOutputTransferDestination.SipUri
    | SipColdReferTransferConfigOutputTransferDestination.PhoneDynamicVariable
    | SipColdReferTransferConfigOutputTransferDestination.SipUriDynamicVariable;

  export interface Phone extends _PhoneDestinationOutput.Raw {
    type: 'phone';
  }
  export interface SipUri extends _SipUriDestinationOutput.Raw {
    type: 'sip_uri';
  }
  export interface PhoneDynamicVariable extends _PhoneDynamicVariableDestinationOutput.Raw {
    type: 'phone_dynamic_variable';
  }
  export interface SipUriDynamicVariable extends _SipUriDynamicVariableDestinationOutput.Raw {
    type: 'sip_uri_dynamic_variable';
  }
}
