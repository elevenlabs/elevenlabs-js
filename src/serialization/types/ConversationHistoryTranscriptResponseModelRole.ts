import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { conversationHistoryTranscriptResponseModelRole } from '../../api/types/ConversationHistoryTranscriptResponseModelRole';

export const ConversationHistoryTranscriptResponseModelRole: core.serialization.Schema<
  ConversationHistoryTranscriptResponseModelRole.Raw,
  ElevenLabs.ConversationHistoryTranscriptResponseModelRole
> = conversationHistoryTranscriptResponseModelRole;

export declare namespace ConversationHistoryTranscriptResponseModelRole {
  export type Raw = 'user' | 'agent';
}
