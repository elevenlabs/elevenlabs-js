import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { conversationAgentResponseType } from '../../api/types/ConversationAgentResponseType';

export const ConversationAgentResponseType: core.serialization.Schema<
  ConversationAgentResponseType.Raw,
  ElevenLabs.ConversationAgentResponseType
> = conversationAgentResponseType;

export declare namespace ConversationAgentResponseType {
  export type Raw = 'agent_response';
}
