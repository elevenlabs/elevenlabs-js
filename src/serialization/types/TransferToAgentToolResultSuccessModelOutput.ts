import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  transferToAgentToolResultSuccessModelOutputRequest,
  transferToAgentToolResultSuccessModelOutputResponse,
} from '../../api/types/TransferToAgentToolResultSuccessModelOutput';
import type { TransferToAgentToolResultSuccessModelOutputBranchInfo } from './TransferToAgentToolResultSuccessModelOutputBranchInfo';
import type { TransferToAgentToolResultSuccessModelOutputStatus } from './TransferToAgentToolResultSuccessModelOutputStatus';

export const TransferToAgentToolResultSuccessModelOutput: core.serialization.Schema<
  TransferToAgentToolResultSuccessModelOutput.Raw,
  ElevenLabs.TransferToAgentToolResultSuccessModelOutput
> = transferToAgentToolResultSuccessModelOutputResponse;

export declare namespace TransferToAgentToolResultSuccessModelOutput {
  export interface Raw {
    status?: TransferToAgentToolResultSuccessModelOutputStatus.Raw | null;
    from_agent: string;
    to_agent: string;
    to_node?: string | null;
    condition: string;
    delay_ms?: number | null;
    transfer_message?: string | null;
    enable_transferred_agent_first_message?: boolean | null;
    branch_info?: TransferToAgentToolResultSuccessModelOutputBranchInfo.Raw | null;
    preserve_client_tts_overrides?: boolean | null;
    preserve_voice_settings?: boolean | null;
  }
}
