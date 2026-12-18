import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import { textSearchMessagesRequestExcludeStatusesItem } from '../../../../../../../../api/resources/agents/resources/conversations/resources/messages/types/TextSearchMessagesRequestExcludeStatusesItem';

export const TextSearchMessagesRequestExcludeStatusesItem: core.serialization.Schema<
  TextSearchMessagesRequestExcludeStatusesItem.Raw,
  ElevenLabs.agents.conversations.messages.TextSearchMessagesRequestExcludeStatusesItem
> = textSearchMessagesRequestExcludeStatusesItem;

export declare namespace TextSearchMessagesRequestExcludeStatusesItem {
  export type Raw = 'initiated' | 'in-progress' | 'processing' | 'done' | 'failed';
}
