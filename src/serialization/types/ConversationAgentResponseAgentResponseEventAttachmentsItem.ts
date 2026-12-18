import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationAgentResponseAgentResponseEventAttachmentsItemRequest,
  conversationAgentResponseAgentResponseEventAttachmentsItemResponse,
} from '../../api/types/ConversationAgentResponseAgentResponseEventAttachmentsItem';

export const ConversationAgentResponseAgentResponseEventAttachmentsItem: core.serialization.Schema<
  ConversationAgentResponseAgentResponseEventAttachmentsItem.Raw,
  ElevenLabs.ConversationAgentResponseAgentResponseEventAttachmentsItem
> = conversationAgentResponseAgentResponseEventAttachmentsItemResponse;

export declare namespace ConversationAgentResponseAgentResponseEventAttachmentsItem {
  export interface Raw {
    url: string;
    name: string;
    mime_type?: string | null;
  }
}
