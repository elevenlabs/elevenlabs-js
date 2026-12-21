import * as core from '../../core';
import {
  SipColdConferenceTransferConfigOutput as _SipColdConferenceTransferConfigOutput,
  sipColdConferenceTransferConfigOutput,
} from './SipColdConferenceTransferConfigOutput';
import {
  SipColdReferTransferConfigOutput as _SipColdReferTransferConfigOutput,
  sipColdReferTransferConfigOutput,
} from './SipColdReferTransferConfigOutput';

export type SipTransferOutputConfig =
  | SipTransferOutputConfig.SipColdConferenceTransfer
  | SipTransferOutputConfig.SipColdReferTransfer;

export namespace SipTransferOutputConfig {
  export interface SipColdConferenceTransfer extends _SipColdConferenceTransferConfigOutput {
    type: 'sip_cold_conference_transfer';
  }
  export interface SipColdReferTransfer extends _SipColdReferTransferConfigOutput {
    type: 'sip_cold_refer_transfer';
  }
}

export const sipTransferOutputConfig: core.serialization.Schema<any, SipTransferOutputConfig> =
  core.serialization.union(core.serialization.discriminant('type', 'type'), {
    sip_cold_conference_transfer: core.serialization.lazyObject(
      () =>
        sipColdConferenceTransferConfigOutput as unknown as core.serialization.ObjectSchema<
          any,
          any
        >,
    ),
    sip_cold_refer_transfer: core.serialization.lazyObject(
      () =>
        sipColdReferTransferConfigOutput as unknown as core.serialization.ObjectSchema<any, any>,
    ),
  });
export const sipTransferOutputConfigResponse = sipTransferOutputConfig;
export const sipTransferOutputConfigRequest = sipTransferOutputConfig;
