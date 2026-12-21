import * as core from '../../core';
import { AgentTransferInput, agentTransferInput } from './AgentTransferInput';

export interface TransferToAgentToolConfigInput {
  transfers: AgentTransferInput[];
}
/**
 * zurg schema for the TransferToAgentToolConfigInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const transferToAgentToolConfigInput: core.serialization.Schema<
  any,
  TransferToAgentToolConfigInput
> = core.serialization.object({
  transfers: core.serialization.list(core.serialization.lazy(() => agentTransferInput)),
});
export const transferToAgentToolConfigInputResponse = transferToAgentToolConfigInput;
export const transferToAgentToolConfigInputRequest = transferToAgentToolConfigInput;
