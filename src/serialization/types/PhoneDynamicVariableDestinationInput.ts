import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  phoneDynamicVariableDestinationInputRequest,
  phoneDynamicVariableDestinationInputResponse,
} from '../../api/types/PhoneDynamicVariableDestinationInput';

export const PhoneDynamicVariableDestinationInput: core.serialization.Schema<
  PhoneDynamicVariableDestinationInput.Raw,
  ElevenLabs.PhoneDynamicVariableDestinationInput
> = phoneDynamicVariableDestinationInputResponse;

export declare namespace PhoneDynamicVariableDestinationInput {
  export interface Raw {
    destination: string;
  }
}
