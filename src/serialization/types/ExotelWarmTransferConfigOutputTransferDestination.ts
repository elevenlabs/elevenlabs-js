import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  exotelWarmTransferConfigOutputTransferDestinationRequest,
  exotelWarmTransferConfigOutputTransferDestinationResponse,
} from '../../api/types/ExotelWarmTransferConfigOutputTransferDestination';
import type { PhoneDestinationOutput as _PhoneDestinationOutput } from './PhoneDestinationOutput';
import type { PhoneDynamicVariableDestinationOutput as _PhoneDynamicVariableDestinationOutput } from './PhoneDynamicVariableDestinationOutput';

export const ExotelWarmTransferConfigOutputTransferDestination: core.serialization.Schema<
  ExotelWarmTransferConfigOutputTransferDestination.Raw,
  ElevenLabs.ExotelWarmTransferConfigOutputTransferDestination
> = exotelWarmTransferConfigOutputTransferDestinationResponse;

export declare namespace ExotelWarmTransferConfigOutputTransferDestination {
  export type Raw =
    | ExotelWarmTransferConfigOutputTransferDestination.Phone
    | ExotelWarmTransferConfigOutputTransferDestination.PhoneDynamicVariable;

  export interface Phone extends _PhoneDestinationOutput.Raw {
    type: 'phone';
  }
  export interface PhoneDynamicVariable extends _PhoneDynamicVariableDestinationOutput.Raw {
    type: 'phone_dynamic_variable';
  }
}
