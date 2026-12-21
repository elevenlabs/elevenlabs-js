import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationAgentResponseAgentResponseEventRequest,
  conversationAgentResponseAgentResponseEventResponse,
} from '../../api/types/ConversationAgentResponseAgentResponseEvent';
import type { ConversationAgentResponseAgentResponseEventAttachmentsItem } from './ConversationAgentResponseAgentResponseEventAttachmentsItem';
import type { ConversationAgentResponseAgentResponseEventResponseType } from './ConversationAgentResponseAgentResponseEventResponseType';

export const ConversationAgentResponseAgentResponseEvent: core.serialization.Schema<
  ConversationAgentResponseAgentResponseEvent.Raw,
  ElevenLabs.ConversationAgentResponseAgentResponseEvent
> = conversationAgentResponseAgentResponseEventResponse;

export declare namespace ConversationAgentResponseAgentResponseEvent {
  export interface Raw {
    agent_response: string;
    event_id: number;
    response_id: string;
    in_response_to_ids?: string[] | null;
    response_type?: ConversationAgentResponseAgentResponseEventResponseType.Raw | null;
    attachments?: ConversationAgentResponseAgentResponseEventAttachmentsItem.Raw[] | null;
  }
}
