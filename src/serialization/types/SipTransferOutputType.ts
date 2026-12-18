import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { sipTransferOutputType } from '../../api/types/SipTransferOutputType';

export const SipTransferOutputType: core.serialization.Schema<
  SipTransferOutputType.Raw,
  ElevenLabs.SipTransferOutputType
> = sipTransferOutputType;

export declare namespace SipTransferOutputType {
  export type Raw = 'sip_trunk';
}
