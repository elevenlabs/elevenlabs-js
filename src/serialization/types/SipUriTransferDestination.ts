import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  sipUriTransferDestinationRequest,
  sipUriTransferDestinationResponse,
} from '../../api/types/SipUriTransferDestination';

export const SipUriTransferDestination: core.serialization.Schema<
  SipUriTransferDestination.Raw,
  ElevenLabs.SipUriTransferDestination
> = sipUriTransferDestinationResponse;

export declare namespace SipUriTransferDestination {
  export interface Raw {
    sip_uri: string;
  }
}
