import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  twilioWarmConferenceTransferConfigOutputTransferDestinationRequest,
  twilioWarmConferenceTransferConfigOutputTransferDestinationResponse,
} from '../../api/types/TwilioWarmConferenceTransferConfigOutputTransferDestination';
import type { PhoneDestinationOutput as _PhoneDestinationOutput } from './PhoneDestinationOutput';
import type { PhoneDynamicVariableDestinationOutput as _PhoneDynamicVariableDestinationOutput } from './PhoneDynamicVariableDestinationOutput';

export const TwilioWarmConferenceTransferConfigOutputTransferDestination: core.serialization.Schema<
  TwilioWarmConferenceTransferConfigOutputTransferDestination.Raw,
  ElevenLabs.TwilioWarmConferenceTransferConfigOutputTransferDestination
> = twilioWarmConferenceTransferConfigOutputTransferDestinationResponse;

export declare namespace TwilioWarmConferenceTransferConfigOutputTransferDestination {
  export type Raw =
    | TwilioWarmConferenceTransferConfigOutputTransferDestination.Phone
    | TwilioWarmConferenceTransferConfigOutputTransferDestination.PhoneDynamicVariable;

  export interface Phone extends _PhoneDestinationOutput.Raw {
    type: 'phone';
  }
  export interface PhoneDynamicVariable extends _PhoneDynamicVariableDestinationOutput.Raw {
    type: 'phone_dynamic_variable';
  }
}
