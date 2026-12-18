import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  sipUriDestinationInputRequest,
  sipUriDestinationInputResponse,
} from '../../api/types/SipUriDestinationInput';

export const SipUriDestinationInput: core.serialization.Schema<
  SipUriDestinationInput.Raw,
  ElevenLabs.SipUriDestinationInput
> = sipUriDestinationInputResponse;

export declare namespace SipUriDestinationInput {
  export interface Raw {
    destination: string;
  }
}
