import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { sipColdReferTransferConfigOutputType } from '../../api/types/SipColdReferTransferConfigOutputType';

export const SipColdReferTransferConfigOutputType: core.serialization.Schema<
  SipColdReferTransferConfigOutputType.Raw,
  ElevenLabs.SipColdReferTransferConfigOutputType
> = sipColdReferTransferConfigOutputType;

export declare namespace SipColdReferTransferConfigOutputType {
  export type Raw = 'sip_cold_refer_transfer';
}
