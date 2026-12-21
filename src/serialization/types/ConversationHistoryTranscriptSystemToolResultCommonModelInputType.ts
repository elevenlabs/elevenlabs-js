import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { conversationHistoryTranscriptSystemToolResultCommonModelInputType } from '../../api/types/ConversationHistoryTranscriptSystemToolResultCommonModelInputType';

export const ConversationHistoryTranscriptSystemToolResultCommonModelInputType: core.serialization.Schema<
  ConversationHistoryTranscriptSystemToolResultCommonModelInputType.Raw,
  ElevenLabs.ConversationHistoryTranscriptSystemToolResultCommonModelInputType
> = conversationHistoryTranscriptSystemToolResultCommonModelInputType;

export declare namespace ConversationHistoryTranscriptSystemToolResultCommonModelInputType {
  export type Raw = 'system';
}
