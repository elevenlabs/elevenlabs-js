import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  transferToAgentToolResultSuccessModelInputRequest,
  transferToAgentToolResultSuccessModelInputResponse,
} from '../../api/types/TransferToAgentToolResultSuccessModelInput';
import type { TransferToAgentToolResultSuccessModelInputBranchInfo } from './TransferToAgentToolResultSuccessModelInputBranchInfo';
import type { TransferToAgentToolResultSuccessModelInputStatus } from './TransferToAgentToolResultSuccessModelInputStatus';

export const TransferToAgentToolResultSuccessModelInput: core.serialization.Schema<
  TransferToAgentToolResultSuccessModelInput.Raw,
  ElevenLabs.TransferToAgentToolResultSuccessModelInput
> = transferToAgentToolResultSuccessModelInputResponse;

export declare namespace TransferToAgentToolResultSuccessModelInput {
  export interface Raw {
    status?: TransferToAgentToolResultSuccessModelInputStatus.Raw | null;
    from_agent: string;
    to_agent: string;
    to_node?: string | null;
    condition: string;
    delay_ms?: number | null;
    transfer_message?: string | null;
    enable_transferred_agent_first_message?: boolean | null;
    branch_info?: TransferToAgentToolResultSuccessModelInputBranchInfo.Raw | null;
    preserve_client_tts_overrides?: boolean | null;
    preserve_voice_settings?: boolean | null;
  }
}
