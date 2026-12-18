import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { conversationHistoryTranscriptCommonModelOutputRole } from '../../api/types/ConversationHistoryTranscriptCommonModelOutputRole';

export const ConversationHistoryTranscriptCommonModelOutputRole: core.serialization.Schema<
  ConversationHistoryTranscriptCommonModelOutputRole.Raw,
  ElevenLabs.ConversationHistoryTranscriptCommonModelOutputRole
> = conversationHistoryTranscriptCommonModelOutputRole;

export declare namespace ConversationHistoryTranscriptCommonModelOutputRole {
  export type Raw = 'user' | 'agent';
}
