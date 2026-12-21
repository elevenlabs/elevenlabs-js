import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  sipUriDynamicVariableTransferDestinationRequest,
  sipUriDynamicVariableTransferDestinationResponse,
} from '../../api/types/SipUriDynamicVariableTransferDestination';

export const SipUriDynamicVariableTransferDestination: core.serialization.Schema<
  SipUriDynamicVariableTransferDestination.Raw,
  ElevenLabs.SipUriDynamicVariableTransferDestination
> = sipUriDynamicVariableTransferDestinationResponse;

export declare namespace SipUriDynamicVariableTransferDestination {
  export interface Raw {
    sip_uri: string;
  }
}
