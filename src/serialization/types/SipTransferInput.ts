import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  sipTransferInputRequest,
  sipTransferInputResponse,
} from '../../api/types/SipTransferInput';
import type { SipTransferInputConfig } from './SipTransferInputConfig';

export const SipTransferInput: core.serialization.Schema<
  SipTransferInput.Raw,
  ElevenLabs.SipTransferInput
> = sipTransferInputResponse;

export declare namespace SipTransferInput {
  export interface Raw {
    config: SipTransferInputConfig.Raw;
  }
}
