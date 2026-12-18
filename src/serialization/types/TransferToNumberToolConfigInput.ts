import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  transferToNumberToolConfigInputRequest,
  transferToNumberToolConfigInputResponse,
} from '../../api/types/TransferToNumberToolConfigInput';
import type { PhoneNumberTransfer } from './PhoneNumberTransfer';
import type { TransferRuleInput } from './TransferRuleInput';

export const TransferToNumberToolConfigInput: core.serialization.Schema<
  TransferToNumberToolConfigInput.Raw,
  ElevenLabs.TransferToNumberToolConfigInput
> = transferToNumberToolConfigInputResponse;

export declare namespace TransferToNumberToolConfigInput {
  export interface Raw {
    transfers: PhoneNumberTransfer.Raw[];
    transfer_rules?: TransferRuleInput.Raw[] | null;
    enable_client_message?: boolean | null;
  }
}
