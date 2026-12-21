import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  twilioColdBlindTransferConfigInputTransferDestinationRequest,
  twilioColdBlindTransferConfigInputTransferDestinationResponse,
} from '../../api/types/TwilioColdBlindTransferConfigInputTransferDestination';
import type { PhoneDestinationInput as _PhoneDestinationInput } from './PhoneDestinationInput';
import type { PhoneDynamicVariableDestinationInput as _PhoneDynamicVariableDestinationInput } from './PhoneDynamicVariableDestinationInput';

export const TwilioColdBlindTransferConfigInputTransferDestination: core.serialization.Schema<
  TwilioColdBlindTransferConfigInputTransferDestination.Raw,
  ElevenLabs.TwilioColdBlindTransferConfigInputTransferDestination
> = twilioColdBlindTransferConfigInputTransferDestinationResponse;

export declare namespace TwilioColdBlindTransferConfigInputTransferDestination {
  export type Raw =
    | TwilioColdBlindTransferConfigInputTransferDestination.Phone
    | TwilioColdBlindTransferConfigInputTransferDestination.PhoneDynamicVariable;

  export interface Phone extends _PhoneDestinationInput.Raw {
    type: 'phone';
  }
  export interface PhoneDynamicVariable extends _PhoneDynamicVariableDestinationInput.Raw {
    type: 'phone_dynamic_variable';
  }
}
