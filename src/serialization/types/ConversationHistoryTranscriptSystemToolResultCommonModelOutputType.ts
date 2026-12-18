import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { conversationHistoryTranscriptSystemToolResultCommonModelOutputType } from '../../api/types/ConversationHistoryTranscriptSystemToolResultCommonModelOutputType';

export const ConversationHistoryTranscriptSystemToolResultCommonModelOutputType: core.serialization.Schema<
  ConversationHistoryTranscriptSystemToolResultCommonModelOutputType.Raw,
  ElevenLabs.ConversationHistoryTranscriptSystemToolResultCommonModelOutputType
> = conversationHistoryTranscriptSystemToolResultCommonModelOutputType;

export declare namespace ConversationHistoryTranscriptSystemToolResultCommonModelOutputType {
  export type Raw = 'system';
}
