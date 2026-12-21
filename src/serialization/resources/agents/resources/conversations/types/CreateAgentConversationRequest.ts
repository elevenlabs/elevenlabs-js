import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  createAgentConversationRequestRequest,
  createAgentConversationRequestResponse,
} from '../../../../../../api/resources/agents/resources/conversations/types/CreateAgentConversationRequest';
import type { AgentMessagesPersistedAgent } from '../../../../../types/AgentMessagesPersistedAgent';

export const CreateAgentConversationRequest: core.serialization.Schema<
  CreateAgentConversationRequest.Raw,
  ElevenLabs.agents.conversations.CreateAgentConversationRequest
> = createAgentConversationRequestResponse;

export declare namespace CreateAgentConversationRequest {
  export interface Raw {
    agent: AgentMessagesPersistedAgent.Raw;
    environment?: string | null;
    user_id?: string | null;
    dynamic_variables?: Record<string, unknown> | null;
  }
}
