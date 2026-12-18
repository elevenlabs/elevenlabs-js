import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  exotelColdBlindTransferConfigInputTransferDestinationRequest,
  exotelColdBlindTransferConfigInputTransferDestinationResponse,
} from '../../api/types/ExotelColdBlindTransferConfigInputTransferDestination';
import type { PhoneDestinationInput as _PhoneDestinationInput } from './PhoneDestinationInput';
import type { PhoneDynamicVariableDestinationInput as _PhoneDynamicVariableDestinationInput } from './PhoneDynamicVariableDestinationInput';

export const ExotelColdBlindTransferConfigInputTransferDestination: core.serialization.Schema<
  ExotelColdBlindTransferConfigInputTransferDestination.Raw,
  ElevenLabs.ExotelColdBlindTransferConfigInputTransferDestination
> = exotelColdBlindTransferConfigInputTransferDestinationResponse;

export declare namespace ExotelColdBlindTransferConfigInputTransferDestination {
  export type Raw =
    | ExotelColdBlindTransferConfigInputTransferDestination.Phone
    | ExotelColdBlindTransferConfigInputTransferDestination.PhoneDynamicVariable;

  export interface Phone extends _PhoneDestinationInput.Raw {
    type: 'phone';
  }
  export interface PhoneDynamicVariable extends _PhoneDynamicVariableDestinationInput.Raw {
    type: 'phone_dynamic_variable';
  }
}
