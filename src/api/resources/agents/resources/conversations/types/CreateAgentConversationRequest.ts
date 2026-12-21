import * as core from '../../../../../../core';
import {
  AgentMessagesPersistedAgent,
  agentMessagesPersistedAgent,
} from '../../../../../types/AgentMessagesPersistedAgent';

export interface CreateAgentConversationRequest {
  agent: AgentMessagesPersistedAgent;
  /** The environment to use for resolving environment variables (e.g. 'production', 'staging'). Defaults to the branch's environment, then 'production'. */
  environment?: string;
  /** ID of the end user participating in this conversation (for agent owner's user identification) */
  userId?: string;
  dynamicVariables?: Record<string, unknown>;
}
/**
 * zurg schema for the CreateAgentConversationRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createAgentConversationRequest: core.serialization.Schema<
  any,
  CreateAgentConversationRequest
> = core.serialization.object({
  agent: core.serialization.lazy(() => agentMessagesPersistedAgent),
  environment: core.serialization.string().optional(),
  userId: core.serialization.property('user_id', core.serialization.string().optional()),
  dynamicVariables: core.serialization.property(
    'dynamic_variables',
    core.serialization.record(core.serialization.string(), core.serialization.unknown()).optional(),
  ),
});
export const createAgentConversationRequestResponse = createAgentConversationRequest;
export const createAgentConversationRequestRequest = createAgentConversationRequest;
