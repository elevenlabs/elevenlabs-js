import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { agentMessagesPersistedAgentType } from '../../api/types/AgentMessagesPersistedAgentType';

export const AgentMessagesPersistedAgentType: core.serialization.Schema<
  AgentMessagesPersistedAgentType.Raw,
  ElevenLabs.AgentMessagesPersistedAgentType
> = agentMessagesPersistedAgentType;

export declare namespace AgentMessagesPersistedAgentType {
  export type Raw = 'persisted';
}
