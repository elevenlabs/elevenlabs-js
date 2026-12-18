import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  sipUriDynamicVariableDestinationInputRequest,
  sipUriDynamicVariableDestinationInputResponse,
} from '../../api/types/SipUriDynamicVariableDestinationInput';

export const SipUriDynamicVariableDestinationInput: core.serialization.Schema<
  SipUriDynamicVariableDestinationInput.Raw,
  ElevenLabs.SipUriDynamicVariableDestinationInput
> = sipUriDynamicVariableDestinationInputResponse;

export declare namespace SipUriDynamicVariableDestinationInput {
  export interface Raw {
    destination: string;
  }
}
