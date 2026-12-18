import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  twilioColdBlindTransferConfigOutputTransferDestinationRequest,
  twilioColdBlindTransferConfigOutputTransferDestinationResponse,
} from '../../api/types/TwilioColdBlindTransferConfigOutputTransferDestination';
import type { PhoneDestinationOutput as _PhoneDestinationOutput } from './PhoneDestinationOutput';
import type { PhoneDynamicVariableDestinationOutput as _PhoneDynamicVariableDestinationOutput } from './PhoneDynamicVariableDestinationOutput';

export const TwilioColdBlindTransferConfigOutputTransferDestination: core.serialization.Schema<
  TwilioColdBlindTransferConfigOutputTransferDestination.Raw,
  ElevenLabs.TwilioColdBlindTransferConfigOutputTransferDestination
> = twilioColdBlindTransferConfigOutputTransferDestinationResponse;

export declare namespace TwilioColdBlindTransferConfigOutputTransferDestination {
  export type Raw =
    | TwilioColdBlindTransferConfigOutputTransferDestination.Phone
    | TwilioColdBlindTransferConfigOutputTransferDestination.PhoneDynamicVariable;

  export interface Phone extends _PhoneDestinationOutput.Raw {
    type: 'phone';
  }
  export interface PhoneDynamicVariable extends _PhoneDynamicVariableDestinationOutput.Raw {
    type: 'phone_dynamic_variable';
  }
}
