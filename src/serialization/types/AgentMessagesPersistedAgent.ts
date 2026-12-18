import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  agentMessagesPersistedAgentRequest,
  agentMessagesPersistedAgentResponse,
} from '../../api/types/AgentMessagesPersistedAgent';
import type { AgentMessagesOverrides } from './AgentMessagesOverrides';
import type { AgentMessagesPersistedAgentType } from './AgentMessagesPersistedAgentType';

export const AgentMessagesPersistedAgent: core.serialization.Schema<
  AgentMessagesPersistedAgent.Raw,
  ElevenLabs.AgentMessagesPersistedAgent
> = agentMessagesPersistedAgentResponse;

export declare namespace AgentMessagesPersistedAgent {
  export interface Raw {
    type: AgentMessagesPersistedAgentType.Raw;
    agent_id: string;
    branch_id?: string | null;
    overrides?: AgentMessagesOverrides.Raw | null;
  }
}
