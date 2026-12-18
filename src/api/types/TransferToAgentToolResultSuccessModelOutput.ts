import * as core from '../../core';
import {
  TransferToAgentToolResultSuccessModelOutputStatus,
  transferToAgentToolResultSuccessModelOutputStatus,
} from './TransferToAgentToolResultSuccessModelOutputStatus';
import {
  TransferToAgentToolResultSuccessModelOutputBranchInfo,
  transferToAgentToolResultSuccessModelOutputBranchInfo,
} from './TransferToAgentToolResultSuccessModelOutputBranchInfo';

export interface TransferToAgentToolResultSuccessModelOutput {
  status?: TransferToAgentToolResultSuccessModelOutputStatus;
  fromAgent: string;
  toAgent: string;
  toNode?: string;
  condition: string;
  delayMs?: number;
  transferMessage?: string;
  enableTransferredAgentFirstMessage?: boolean;
  branchInfo?: TransferToAgentToolResultSuccessModelOutputBranchInfo;
  preserveClientTtsOverrides?: boolean;
  preserveVoiceSettings?: boolean;
}
/**
 * zurg schema for the TransferToAgentToolResultSuccessModelOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const transferToAgentToolResultSuccessModelOutput: core.serialization.Schema<
  any,
  TransferToAgentToolResultSuccessModelOutput
> = core.serialization.object({
  status: core.serialization
    .lazy(() => transferToAgentToolResultSuccessModelOutputStatus)
    .optional(),
  fromAgent: core.serialization.property('from_agent', core.serialization.string()),
  toAgent: core.serialization.property('to_agent', core.serialization.string()),
  toNode: core.serialization.property('to_node', core.serialization.string().optional()),
  condition: core.serialization.string(),
  delayMs: core.serialization.property('delay_ms', core.serialization.number().optional()),
  transferMessage: core.serialization.property(
    'transfer_message',
    core.serialization.string().optional(),
  ),
  enableTransferredAgentFirstMessage: core.serialization.property(
    'enable_transferred_agent_first_message',
    core.serialization.boolean().optional(),
  ),
  branchInfo: core.serialization.property(
    'branch_info',
    core.serialization.lazy(() => transferToAgentToolResultSuccessModelOutputBranchInfo).optional(),
  ),
  preserveClientTtsOverrides: core.serialization.property(
    'preserve_client_tts_overrides',
    core.serialization.boolean().optional(),
  ),
  preserveVoiceSettings: core.serialization.property(
    'preserve_voice_settings',
    core.serialization.boolean().optional(),
  ),
});
export const transferToAgentToolResultSuccessModelOutputResponse =
  transferToAgentToolResultSuccessModelOutput;
export const transferToAgentToolResultSuccessModelOutputRequest =
  transferToAgentToolResultSuccessModelOutput;
