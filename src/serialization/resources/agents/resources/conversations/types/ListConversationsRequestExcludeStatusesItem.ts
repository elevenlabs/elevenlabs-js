import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { listConversationsRequestExcludeStatusesItem } from '../../../../../../api/resources/agents/resources/conversations/types/ListConversationsRequestExcludeStatusesItem';

export const ListConversationsRequestExcludeStatusesItem: core.serialization.Schema<
  ListConversationsRequestExcludeStatusesItem.Raw,
  ElevenLabs.agents.conversations.ListConversationsRequestExcludeStatusesItem
> = listConversationsRequestExcludeStatusesItem;

export declare namespace ListConversationsRequestExcludeStatusesItem {
  export type Raw = 'initiated' | 'in-progress' | 'processing' | 'done' | 'failed';
}
