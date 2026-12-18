import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  sipTransferOutputConfigRequest,
  sipTransferOutputConfigResponse,
} from '../../api/types/SipTransferOutputConfig';
import type { SipColdConferenceTransferConfigOutput as _SipColdConferenceTransferConfigOutput } from './SipColdConferenceTransferConfigOutput';
import type { SipColdReferTransferConfigOutput as _SipColdReferTransferConfigOutput } from './SipColdReferTransferConfigOutput';

export const SipTransferOutputConfig: core.serialization.Schema<
  SipTransferOutputConfig.Raw,
  ElevenLabs.SipTransferOutputConfig
> = sipTransferOutputConfigResponse;

export declare namespace SipTransferOutputConfig {
  export type Raw =
    | SipTransferOutputConfig.SipColdConferenceTransfer
    | SipTransferOutputConfig.SipColdReferTransfer;

  export interface SipColdConferenceTransfer extends _SipColdConferenceTransferConfigOutput.Raw {
    type: 'sip_cold_conference_transfer';
  }
  export interface SipColdReferTransfer extends _SipColdReferTransferConfigOutput.Raw {
    type: 'sip_cold_refer_transfer';
  }
}
