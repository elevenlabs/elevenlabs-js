import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationAgentResponseRequest,
  conversationAgentResponseResponse,
} from '../../api/types/ConversationAgentResponse';
import type { ConversationAgentResponseAgentResponseEvent } from './ConversationAgentResponseAgentResponseEvent';
import type { ConversationAgentResponseType } from './ConversationAgentResponseType';

export const ConversationAgentResponse: core.serialization.Schema<
  ConversationAgentResponse.Raw,
  ElevenLabs.ConversationAgentResponse
> = conversationAgentResponseResponse;

export declare namespace ConversationAgentResponse {
  export interface Raw {
    agent_response_event: ConversationAgentResponseAgentResponseEvent.Raw;
    type?: ConversationAgentResponseType.Raw | null;
  }
}
