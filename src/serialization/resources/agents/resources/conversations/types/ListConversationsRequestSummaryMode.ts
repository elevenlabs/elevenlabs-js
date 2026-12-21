import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { listConversationsRequestSummaryMode } from '../../../../../../api/resources/agents/resources/conversations/types/ListConversationsRequestSummaryMode';

export const ListConversationsRequestSummaryMode: core.serialization.Schema<
  ListConversationsRequestSummaryMode.Raw,
  ElevenLabs.agents.conversations.ListConversationsRequestSummaryMode
> = listConversationsRequestSummaryMode;

export declare namespace ListConversationsRequestSummaryMode {
  export type Raw = 'exclude' | 'include';
}
