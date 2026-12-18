import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { conversationAgentResponseAgentResponseEventResponseType } from '../../api/types/ConversationAgentResponseAgentResponseEventResponseType';

export const ConversationAgentResponseAgentResponseEventResponseType: core.serialization.Schema<
  ConversationAgentResponseAgentResponseEventResponseType.Raw,
  ElevenLabs.ConversationAgentResponseAgentResponseEventResponseType
> = conversationAgentResponseAgentResponseEventResponseType;

export declare namespace ConversationAgentResponseAgentResponseEventResponseType {
  export type Raw = 'text' | 'voice';
}
