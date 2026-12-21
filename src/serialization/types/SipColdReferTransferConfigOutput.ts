import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  sipColdReferTransferConfigOutputRequest,
  sipColdReferTransferConfigOutputResponse,
} from '../../api/types/SipColdReferTransferConfigOutput';
import type { SipColdReferTransferConfigOutputCustomSipHeadersItem } from './SipColdReferTransferConfigOutputCustomSipHeadersItem';
import type { SipColdReferTransferConfigOutputTransferDestination } from './SipColdReferTransferConfigOutputTransferDestination';
import type { SipColdReferTransferConfigOutputType } from './SipColdReferTransferConfigOutputType';
import type { UuiTransferConfig } from './UuiTransferConfig';

export const SipColdReferTransferConfigOutput: core.serialization.Schema<
  SipColdReferTransferConfigOutput.Raw,
  ElevenLabs.SipColdReferTransferConfigOutput
> = sipColdReferTransferConfigOutputResponse as unknown as core.serialization.Schema<
  SipColdReferTransferConfigOutput.Raw,
  ElevenLabs.SipColdReferTransferConfigOutput
>;

export declare namespace SipColdReferTransferConfigOutput {
  export interface Raw {
    custom_sip_headers: SipColdReferTransferConfigOutputCustomSipHeadersItem.Raw[];
    transfer_destination: SipColdReferTransferConfigOutputTransferDestination.Raw;
    type: SipColdReferTransferConfigOutputType.Raw;
    uui: UuiTransferConfig.Raw | null;
    play_dialtone: boolean;
  }
}
