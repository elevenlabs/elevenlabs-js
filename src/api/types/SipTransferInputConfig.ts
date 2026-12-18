import * as core from '../../core';
import {
  SipColdConferenceTransferConfigInput as _SipColdConferenceTransferConfigInput,
  sipColdConferenceTransferConfigInput,
} from './SipColdConferenceTransferConfigInput';
import {
  SipColdReferTransferConfigInput as _SipColdReferTransferConfigInput,
  sipColdReferTransferConfigInput,
} from './SipColdReferTransferConfigInput';

export type SipTransferInputConfig =
  | SipTransferInputConfig.SipColdConferenceTransfer
  | SipTransferInputConfig.SipColdReferTransfer;

export namespace SipTransferInputConfig {
  export interface SipColdConferenceTransfer extends _SipColdConferenceTransferConfigInput {
    type: 'sip_cold_conference_transfer';
  }
  export interface SipColdReferTransfer extends _SipColdReferTransferConfigInput {
    type: 'sip_cold_refer_transfer';
  }
}

export const sipTransferInputConfig: core.serialization.Schema<any, SipTransferInputConfig> =
  core.serialization.union(core.serialization.discriminant('type', 'type'), {
    sip_cold_conference_transfer: core.serialization.lazyObject(
      () =>
        sipColdConferenceTransferConfigInput as unknown as core.serialization.ObjectSchema<
          any,
          any
        >,
    ),
    sip_cold_refer_transfer: core.serialization.lazyObject(
      () => sipColdReferTransferConfigInput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
  });
export const sipTransferInputConfigResponse = sipTransferInputConfig;
export const sipTransferInputConfigRequest = sipTransferInputConfig;
