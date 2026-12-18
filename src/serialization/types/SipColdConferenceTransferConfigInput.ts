import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  sipColdConferenceTransferConfigInputRequest,
  sipColdConferenceTransferConfigInputResponse,
} from '../../api/types/SipColdConferenceTransferConfigInput';
import type { SipColdConferenceTransferConfigInputCustomSipHeadersItem } from './SipColdConferenceTransferConfigInputCustomSipHeadersItem';
import type { SipColdConferenceTransferConfigInputTransferDestination } from './SipColdConferenceTransferConfigInputTransferDestination';

export const SipColdConferenceTransferConfigInput: core.serialization.Schema<
  SipColdConferenceTransferConfigInput.Raw,
  ElevenLabs.SipColdConferenceTransferConfigInput
> = sipColdConferenceTransferConfigInputResponse;

export declare namespace SipColdConferenceTransferConfigInput {
  export interface Raw {
    custom_sip_headers?: SipColdConferenceTransferConfigInputCustomSipHeadersItem.Raw[] | null;
    transfer_destination: SipColdConferenceTransferConfigInputTransferDestination.Raw;
  }
}
