import * as core from '../../core';
import {
  AgentMessagesPersistedAgentType,
  agentMessagesPersistedAgentType,
} from './AgentMessagesPersistedAgentType';
import { AgentMessagesOverrides, agentMessagesOverrides } from './AgentMessagesOverrides';

export interface AgentMessagesPersistedAgent {
  type: AgentMessagesPersistedAgentType;
  agentId: string;
  /** ID of the agent branch to use for this conversation */
  branchId?: string;
  overrides?: AgentMessagesOverrides;
}
/**
 * zurg schema for the AgentMessagesPersistedAgent model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentMessagesPersistedAgent: core.serialization.Schema<
  any,
  AgentMessagesPersistedAgent
> = core.serialization.object({
  type: core.serialization.lazy(() => agentMessagesPersistedAgentType),
  agentId: core.serialization.property('agent_id', core.serialization.string()),
  branchId: core.serialization.property('branch_id', core.serialization.string().optional()),
  overrides: core.serialization.lazy(() => agentMessagesOverrides).optional(),
});
export const agentMessagesPersistedAgentResponse = agentMessagesPersistedAgent;
export const agentMessagesPersistedAgentRequest = agentMessagesPersistedAgent;
