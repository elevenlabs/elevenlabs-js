import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { conversationHistoryTranscriptCommonModelInputToolResultsItem } from '../../api/types/ConversationHistoryTranscriptCommonModelInputToolResultsItem';
import type { ConversationHistoryTranscriptCommonModelInputToolResultsItem } from './ConversationHistoryTranscriptCommonModelInputToolResultsItem';

export const ConversationHistoryTranscriptCommonModelInputToolResults: core.serialization.Schema<
  ConversationHistoryTranscriptCommonModelInputToolResults.Raw,
  ElevenLabs.ConversationHistoryTranscriptCommonModelInputToolResults
> = core.serialization.list(
  core.serialization.lazy(() => conversationHistoryTranscriptCommonModelInputToolResultsItem),
);

export declare namespace ConversationHistoryTranscriptCommonModelInputToolResults {
  export type Raw = ConversationHistoryTranscriptCommonModelInputToolResultsItem.Raw[];
}
