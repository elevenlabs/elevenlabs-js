import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  transferToNumberToolConfigOutputRequest,
  transferToNumberToolConfigOutputResponse,
} from '../../api/types/TransferToNumberToolConfigOutput';
import type { PhoneNumberTransfer } from './PhoneNumberTransfer';
import type { TransferRuleOutput } from './TransferRuleOutput';

export const TransferToNumberToolConfigOutput: core.serialization.Schema<
  TransferToNumberToolConfigOutput.Raw,
  ElevenLabs.TransferToNumberToolConfigOutput
> = transferToNumberToolConfigOutputResponse;

export declare namespace TransferToNumberToolConfigOutput {
  export interface Raw {
    transfers: PhoneNumberTransfer.Raw[];
    transfer_rules?: TransferRuleOutput.Raw[] | null;
    enable_client_message?: boolean | null;
  }
}
