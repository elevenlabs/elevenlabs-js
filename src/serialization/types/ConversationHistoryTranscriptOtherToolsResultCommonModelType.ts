import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { conversationHistoryTranscriptOtherToolsResultCommonModelType } from '../../api/types/ConversationHistoryTranscriptOtherToolsResultCommonModelType';

export const ConversationHistoryTranscriptOtherToolsResultCommonModelType: core.serialization.Schema<
  ConversationHistoryTranscriptOtherToolsResultCommonModelType.Raw,
  ElevenLabs.ConversationHistoryTranscriptOtherToolsResultCommonModelType
> = conversationHistoryTranscriptOtherToolsResultCommonModelType;

export declare namespace ConversationHistoryTranscriptOtherToolsResultCommonModelType {
  export type Raw = 'client' | 'webhook' | 'mcp' | 'code';
}
