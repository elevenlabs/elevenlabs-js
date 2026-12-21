import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  phoneDestinationInputRequest,
  phoneDestinationInputResponse,
} from '../../api/types/PhoneDestinationInput';

export const PhoneDestinationInput: core.serialization.Schema<
  PhoneDestinationInput.Raw,
  ElevenLabs.PhoneDestinationInput
> = phoneDestinationInputResponse;

export declare namespace PhoneDestinationInput {
  export interface Raw {
    destination: string;
  }
}
