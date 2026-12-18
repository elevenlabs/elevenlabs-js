import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  sipTransferInputConfigRequest,
  sipTransferInputConfigResponse,
} from '../../api/types/SipTransferInputConfig';
import type { SipColdConferenceTransferConfigInput as _SipColdConferenceTransferConfigInput } from './SipColdConferenceTransferConfigInput';
import type { SipColdReferTransferConfigInput as _SipColdReferTransferConfigInput } from './SipColdReferTransferConfigInput';

export const SipTransferInputConfig: core.serialization.Schema<
  SipTransferInputConfig.Raw,
  ElevenLabs.SipTransferInputConfig
> = sipTransferInputConfigResponse;

export declare namespace SipTransferInputConfig {
  export type Raw =
    | SipTransferInputConfig.SipColdConferenceTransfer
    | SipTransferInputConfig.SipColdReferTransfer;

  export interface SipColdConferenceTransfer extends _SipColdConferenceTransferConfigInput.Raw {
    type: 'sip_cold_conference_transfer';
  }
  export interface SipColdReferTransfer extends _SipColdReferTransferConfigInput.Raw {
    type: 'sip_cold_refer_transfer';
  }
}
