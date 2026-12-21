import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  sipTransferOutputRequest,
  sipTransferOutputResponse,
} from '../../api/types/SipTransferOutput';
import type { SipTransferOutputConfig } from './SipTransferOutputConfig';
import type { SipTransferOutputType } from './SipTransferOutputType';

export const SipTransferOutput: core.serialization.Schema<
  SipTransferOutput.Raw,
  ElevenLabs.SipTransferOutput
> = sipTransferOutputResponse as unknown as core.serialization.Schema<
  SipTransferOutput.Raw,
  ElevenLabs.SipTransferOutput
>;

export declare namespace SipTransferOutput {
  export interface Raw {
    type: SipTransferOutputType.Raw;
    config: SipTransferOutputConfig.Raw;
  }
}
