import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { sipColdConferenceTransferConfigOutputType } from '../../api/types/SipColdConferenceTransferConfigOutputType';

export const SipColdConferenceTransferConfigOutputType: core.serialization.Schema<
  SipColdConferenceTransferConfigOutputType.Raw,
  ElevenLabs.SipColdConferenceTransferConfigOutputType
> = sipColdConferenceTransferConfigOutputType;

export declare namespace SipColdConferenceTransferConfigOutputType {
  export type Raw = 'sip_cold_conference_transfer';
}
