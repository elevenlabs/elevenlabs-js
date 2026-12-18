import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  exotelColdBlindTransferConfigOutputTransferDestinationRequest,
  exotelColdBlindTransferConfigOutputTransferDestinationResponse,
} from '../../api/types/ExotelColdBlindTransferConfigOutputTransferDestination';
import type { PhoneDestinationOutput as _PhoneDestinationOutput } from './PhoneDestinationOutput';
import type { PhoneDynamicVariableDestinationOutput as _PhoneDynamicVariableDestinationOutput } from './PhoneDynamicVariableDestinationOutput';

export const ExotelColdBlindTransferConfigOutputTransferDestination: core.serialization.Schema<
  ExotelColdBlindTransferConfigOutputTransferDestination.Raw,
  ElevenLabs.ExotelColdBlindTransferConfigOutputTransferDestination
> = exotelColdBlindTransferConfigOutputTransferDestinationResponse;

export declare namespace ExotelColdBlindTransferConfigOutputTransferDestination {
  export type Raw =
    | ExotelColdBlindTransferConfigOutputTransferDestination.Phone
    | ExotelColdBlindTransferConfigOutputTransferDestination.PhoneDynamicVariable;

  export interface Phone extends _PhoneDestinationOutput.Raw {
    type: 'phone';
  }
  export interface PhoneDynamicVariable extends _PhoneDynamicVariableDestinationOutput.Raw {
    type: 'phone_dynamic_variable';
  }
}
