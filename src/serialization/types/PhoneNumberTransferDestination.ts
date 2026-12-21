import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  phoneNumberTransferDestinationRequest,
  phoneNumberTransferDestinationResponse,
} from '../../api/types/PhoneNumberTransferDestination';

export const PhoneNumberTransferDestination: core.serialization.Schema<
  PhoneNumberTransferDestination.Raw,
  ElevenLabs.PhoneNumberTransferDestination
> = phoneNumberTransferDestinationResponse;

export declare namespace PhoneNumberTransferDestination {
  export interface Raw {
    phone_number: string;
  }
}
