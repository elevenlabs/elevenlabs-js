import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  transferToAgentToolConfigInputRequest,
  transferToAgentToolConfigInputResponse,
} from '../../api/types/TransferToAgentToolConfigInput';
import type { AgentTransferInput } from './AgentTransferInput';

export const TransferToAgentToolConfigInput: core.serialization.Schema<
  TransferToAgentToolConfigInput.Raw,
  ElevenLabs.TransferToAgentToolConfigInput
> = transferToAgentToolConfigInputResponse;

export declare namespace TransferToAgentToolConfigInput {
  export interface Raw {
    transfers: AgentTransferInput.Raw[];
  }
}
