import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  transferToAgentToolConfigOutputRequest,
  transferToAgentToolConfigOutputResponse,
} from '../../api/types/TransferToAgentToolConfigOutput';
import type { AgentTransferOutput } from './AgentTransferOutput';

export const TransferToAgentToolConfigOutput: core.serialization.Schema<
  TransferToAgentToolConfigOutput.Raw,
  ElevenLabs.TransferToAgentToolConfigOutput
> = transferToAgentToolConfigOutputResponse;

export declare namespace TransferToAgentToolConfigOutput {
  export interface Raw {
    transfers: AgentTransferOutput.Raw[];
  }
}
