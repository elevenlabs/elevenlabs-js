import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  sipColdConferenceTransferConfigOutputTransferDestinationRequest,
  sipColdConferenceTransferConfigOutputTransferDestinationResponse,
} from '../../api/types/SipColdConferenceTransferConfigOutputTransferDestination';
import type { PhoneDestinationOutput as _PhoneDestinationOutput } from './PhoneDestinationOutput';
import type { PhoneDynamicVariableDestinationOutput as _PhoneDynamicVariableDestinationOutput } from './PhoneDynamicVariableDestinationOutput';

export const SipColdConferenceTransferConfigOutputTransferDestination: core.serialization.Schema<
  SipColdConferenceTransferConfigOutputTransferDestination.Raw,
  ElevenLabs.SipColdConferenceTransferConfigOutputTransferDestination
> = sipColdConferenceTransferConfigOutputTransferDestinationResponse;

export declare namespace SipColdConferenceTransferConfigOutputTransferDestination {
  export type Raw =
    | SipColdConferenceTransferConfigOutputTransferDestination.Phone
    | SipColdConferenceTransferConfigOutputTransferDestination.PhoneDynamicVariable;

  export interface Phone extends _PhoneDestinationOutput.Raw {
    type: 'phone';
  }
  export interface PhoneDynamicVariable extends _PhoneDynamicVariableDestinationOutput.Raw {
    type: 'phone_dynamic_variable';
  }
}
