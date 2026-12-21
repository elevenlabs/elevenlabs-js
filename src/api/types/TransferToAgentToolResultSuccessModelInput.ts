import * as core from '../../core';
import {
  TransferToAgentToolResultSuccessModelInputStatus,
  transferToAgentToolResultSuccessModelInputStatus,
} from './TransferToAgentToolResultSuccessModelInputStatus';
import {
  TransferToAgentToolResultSuccessModelInputBranchInfo,
  transferToAgentToolResultSuccessModelInputBranchInfo,
} from './TransferToAgentToolResultSuccessModelInputBranchInfo';

export interface TransferToAgentToolResultSuccessModelInput {
  status?: TransferToAgentToolResultSuccessModelInputStatus;
  fromAgent: string;
  toAgent: string;
  toNode?: string;
  condition: string;
  delayMs?: number;
  transferMessage?: string;
  enableTransferredAgentFirstMessage?: boolean;
  branchInfo?: TransferToAgentToolResultSuccessModelInputBranchInfo;
  preserveClientTtsOverrides?: boolean;
  preserveVoiceSettings?: boolean;
}
/**
 * zurg schema for the TransferToAgentToolResultSuccessModelInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const transferToAgentToolResultSuccessModelInput: core.serialization.Schema<
  any,
  TransferToAgentToolResultSuccessModelInput
> = core.serialization.object({
  status: core.serialization
    .lazy(() => transferToAgentToolResultSuccessModelInputStatus)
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
    core.serialization.lazy(() => transferToAgentToolResultSuccessModelInputBranchInfo).optional(),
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
export const transferToAgentToolResultSuccessModelInputResponse =
  transferToAgentToolResultSuccessModelInput;
export const transferToAgentToolResultSuccessModelInputRequest =
  transferToAgentToolResultSuccessModelInput;
