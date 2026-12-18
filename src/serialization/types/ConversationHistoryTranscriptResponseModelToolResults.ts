import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { conversationHistoryTranscriptResponseModelToolResultsItem } from '../../api/types/ConversationHistoryTranscriptResponseModelToolResultsItem';
import type { ConversationHistoryTranscriptResponseModelToolResultsItem } from './ConversationHistoryTranscriptResponseModelToolResultsItem';

export const ConversationHistoryTranscriptResponseModelToolResults: core.serialization.Schema<
  ConversationHistoryTranscriptResponseModelToolResults.Raw,
  ElevenLabs.ConversationHistoryTranscriptResponseModelToolResults
> = core.serialization.list(
  core.serialization.lazy(() => conversationHistoryTranscriptResponseModelToolResultsItem),
);

export declare namespace ConversationHistoryTranscriptResponseModelToolResults {
  export type Raw = ConversationHistoryTranscriptResponseModelToolResultsItem.Raw[];
}
