import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  exotelWarmTransferConfigInputTransferDestinationRequest,
  exotelWarmTransferConfigInputTransferDestinationResponse,
} from '../../api/types/ExotelWarmTransferConfigInputTransferDestination';
import type { PhoneDestinationInput as _PhoneDestinationInput } from './PhoneDestinationInput';
import type { PhoneDynamicVariableDestinationInput as _PhoneDynamicVariableDestinationInput } from './PhoneDynamicVariableDestinationInput';

export const ExotelWarmTransferConfigInputTransferDestination: core.serialization.Schema<
  ExotelWarmTransferConfigInputTransferDestination.Raw,
  ElevenLabs.ExotelWarmTransferConfigInputTransferDestination
> = exotelWarmTransferConfigInputTransferDestinationResponse;

export declare namespace ExotelWarmTransferConfigInputTransferDestination {
  export type Raw =
    | ExotelWarmTransferConfigInputTransferDestination.Phone
    | ExotelWarmTransferConfigInputTransferDestination.PhoneDynamicVariable;

  export interface Phone extends _PhoneDestinationInput.Raw {
    type: 'phone';
  }
  export interface PhoneDynamicVariable extends _PhoneDynamicVariableDestinationInput.Raw {
    type: 'phone_dynamic_variable';
  }
}
