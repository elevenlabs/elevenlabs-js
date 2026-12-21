import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { conversationHistoryTranscriptCommonModelOutputToolResultsItem } from '../../api/types/ConversationHistoryTranscriptCommonModelOutputToolResultsItem';
import type { ConversationHistoryTranscriptCommonModelOutputToolResultsItem } from './ConversationHistoryTranscriptCommonModelOutputToolResultsItem';

export const ConversationHistoryTranscriptCommonModelOutputToolResults: core.serialization.Schema<
  ConversationHistoryTranscriptCommonModelOutputToolResults.Raw,
  ElevenLabs.ConversationHistoryTranscriptCommonModelOutputToolResults
> = core.serialization.list(
  core.serialization.lazy(() => conversationHistoryTranscriptCommonModelOutputToolResultsItem),
);

export declare namespace ConversationHistoryTranscriptCommonModelOutputToolResults {
  export type Raw = ConversationHistoryTranscriptCommonModelOutputToolResultsItem.Raw[];
}
