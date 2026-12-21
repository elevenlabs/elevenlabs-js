import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  sipColdConferenceTransferConfigOutputRequest,
  sipColdConferenceTransferConfigOutputResponse,
} from '../../api/types/SipColdConferenceTransferConfigOutput';
import type { SipColdConferenceTransferConfigOutputCustomSipHeadersItem } from './SipColdConferenceTransferConfigOutputCustomSipHeadersItem';
import type { SipColdConferenceTransferConfigOutputTransferDestination } from './SipColdConferenceTransferConfigOutputTransferDestination';
import type { SipColdConferenceTransferConfigOutputType } from './SipColdConferenceTransferConfigOutputType';

export const SipColdConferenceTransferConfigOutput: core.serialization.Schema<
  SipColdConferenceTransferConfigOutput.Raw,
  ElevenLabs.SipColdConferenceTransferConfigOutput
> = sipColdConferenceTransferConfigOutputResponse as unknown as core.serialization.Schema<
  SipColdConferenceTransferConfigOutput.Raw,
  ElevenLabs.SipColdConferenceTransferConfigOutput
>;

export declare namespace SipColdConferenceTransferConfigOutput {
  export interface Raw {
    custom_sip_headers: SipColdConferenceTransferConfigOutputCustomSipHeadersItem.Raw[];
    transfer_destination: SipColdConferenceTransferConfigOutputTransferDestination.Raw;
    type: SipColdConferenceTransferConfigOutputType.Raw;
  }
}
