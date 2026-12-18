import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { conversationAgentResponseAgentResponseEventAttachmentsItem } from '../../api/types/ConversationAgentResponseAgentResponseEventAttachmentsItem';
import type { ConversationAgentResponseAgentResponseEventAttachmentsItem } from './ConversationAgentResponseAgentResponseEventAttachmentsItem';

export const ConversationAgentResponseAgentResponseEventAttachments: core.serialization.Schema<
  ConversationAgentResponseAgentResponseEventAttachments.Raw,
  ElevenLabs.ConversationAgentResponseAgentResponseEventAttachments
> = core.serialization.list(
  core.serialization.lazy(() => conversationAgentResponseAgentResponseEventAttachmentsItem),
);

export declare namespace ConversationAgentResponseAgentResponseEventAttachments {
  export type Raw = ConversationAgentResponseAgentResponseEventAttachmentsItem.Raw[];
}
