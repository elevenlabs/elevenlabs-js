import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  sipColdConferenceTransferConfigInputTransferDestinationRequest,
  sipColdConferenceTransferConfigInputTransferDestinationResponse,
} from '../../api/types/SipColdConferenceTransferConfigInputTransferDestination';
import type { PhoneDestinationInput as _PhoneDestinationInput } from './PhoneDestinationInput';
import type { PhoneDynamicVariableDestinationInput as _PhoneDynamicVariableDestinationInput } from './PhoneDynamicVariableDestinationInput';

export const SipColdConferenceTransferConfigInputTransferDestination: core.serialization.Schema<
  SipColdConferenceTransferConfigInputTransferDestination.Raw,
  ElevenLabs.SipColdConferenceTransferConfigInputTransferDestination
> = sipColdConferenceTransferConfigInputTransferDestinationResponse;

export declare namespace SipColdConferenceTransferConfigInputTransferDestination {
  export type Raw =
    | SipColdConferenceTransferConfigInputTransferDestination.Phone
    | SipColdConferenceTransferConfigInputTransferDestination.PhoneDynamicVariable;

  export interface Phone extends _PhoneDestinationInput.Raw {
    type: 'phone';
  }
  export interface PhoneDynamicVariable extends _PhoneDynamicVariableDestinationInput.Raw {
    type: 'phone_dynamic_variable';
  }
}
