import * as core from '../../core';
import { AgentTransferOutput, agentTransferOutput } from './AgentTransferOutput';

export interface TransferToAgentToolConfigOutput {
  transfers: AgentTransferOutput[];
}
/**
 * zurg schema for the TransferToAgentToolConfigOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const transferToAgentToolConfigOutput: core.serialization.Schema<
  any,
  TransferToAgentToolConfigOutput
> = core.serialization.object({
  transfers: core.serialization.list(core.serialization.lazy(() => agentTransferOutput)),
});
export const transferToAgentToolConfigOutputResponse = transferToAgentToolConfigOutput;
export const transferToAgentToolConfigOutputRequest = transferToAgentToolConfigOutput;
