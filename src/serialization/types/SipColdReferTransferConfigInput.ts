import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  sipColdReferTransferConfigInputRequest,
  sipColdReferTransferConfigInputResponse,
} from '../../api/types/SipColdReferTransferConfigInput';
import type { SipColdReferTransferConfigInputCustomSipHeadersItem } from './SipColdReferTransferConfigInputCustomSipHeadersItem';
import type { SipColdReferTransferConfigInputTransferDestination } from './SipColdReferTransferConfigInputTransferDestination';
import type { UuiTransferConfig } from './UuiTransferConfig';

export const SipColdReferTransferConfigInput: core.serialization.Schema<
  SipColdReferTransferConfigInput.Raw,
  ElevenLabs.SipColdReferTransferConfigInput
> = sipColdReferTransferConfigInputResponse;

export declare namespace SipColdReferTransferConfigInput {
  export interface Raw {
    custom_sip_headers?: SipColdReferTransferConfigInputCustomSipHeadersItem.Raw[] | null;
    transfer_destination: SipColdReferTransferConfigInputTransferDestination.Raw;
    uui?: UuiTransferConfig.Raw | null;
    play_dialtone?: boolean | null;
  }
}
