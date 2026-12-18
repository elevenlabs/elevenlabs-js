import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  phoneNumberDynamicVariableTransferDestinationRequest,
  phoneNumberDynamicVariableTransferDestinationResponse,
} from '../../api/types/PhoneNumberDynamicVariableTransferDestination';

export const PhoneNumberDynamicVariableTransferDestination: core.serialization.Schema<
  PhoneNumberDynamicVariableTransferDestination.Raw,
  ElevenLabs.PhoneNumberDynamicVariableTransferDestination
> = phoneNumberDynamicVariableTransferDestinationResponse;

export declare namespace PhoneNumberDynamicVariableTransferDestination {
  export interface Raw {
    phone_number: string;
  }
}
