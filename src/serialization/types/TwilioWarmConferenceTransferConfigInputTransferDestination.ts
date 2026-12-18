import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  twilioWarmConferenceTransferConfigInputTransferDestinationRequest,
  twilioWarmConferenceTransferConfigInputTransferDestinationResponse,
} from '../../api/types/TwilioWarmConferenceTransferConfigInputTransferDestination';
import type { PhoneDestinationInput as _PhoneDestinationInput } from './PhoneDestinationInput';
import type { PhoneDynamicVariableDestinationInput as _PhoneDynamicVariableDestinationInput } from './PhoneDynamicVariableDestinationInput';

export const TwilioWarmConferenceTransferConfigInputTransferDestination: core.serialization.Schema<
  TwilioWarmConferenceTransferConfigInputTransferDestination.Raw,
  ElevenLabs.TwilioWarmConferenceTransferConfigInputTransferDestination
> = twilioWarmConferenceTransferConfigInputTransferDestinationResponse;

export declare namespace TwilioWarmConferenceTransferConfigInputTransferDestination {
  export type Raw =
    | TwilioWarmConferenceTransferConfigInputTransferDestination.Phone
    | TwilioWarmConferenceTransferConfigInputTransferDestination.PhoneDynamicVariable;

  export interface Phone extends _PhoneDestinationInput.Raw {
    type: 'phone';
  }
  export interface PhoneDynamicVariable extends _PhoneDynamicVariableDestinationInput.Raw {
    type: 'phone_dynamic_variable';
  }
}
