import type * as ElevenLabs from '../../../../../../../../api';
import * as core from '../../../../../../../../core';
import { textSearchMessagesRequestSummaryMode } from '../../../../../../../../api/resources/agents/resources/conversations/resources/messages/types/TextSearchMessagesRequestSummaryMode';

export const TextSearchMessagesRequestSummaryMode: core.serialization.Schema<
  TextSearchMessagesRequestSummaryMode.Raw,
  ElevenLabs.agents.conversations.messages.TextSearchMessagesRequestSummaryMode
> = textSearchMessagesRequestSummaryMode;

export declare namespace TextSearchMessagesRequestSummaryMode {
  export type Raw = 'exclude' | 'include';
}
