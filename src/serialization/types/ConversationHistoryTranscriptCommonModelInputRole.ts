import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { conversationHistoryTranscriptCommonModelInputRole } from '../../api/types/ConversationHistoryTranscriptCommonModelInputRole';

export const ConversationHistoryTranscriptCommonModelInputRole: core.serialization.Schema<
  ConversationHistoryTranscriptCommonModelInputRole.Raw,
  ElevenLabs.ConversationHistoryTranscriptCommonModelInputRole
> = conversationHistoryTranscriptCommonModelInputRole;

export declare namespace ConversationHistoryTranscriptCommonModelInputRole {
  export type Raw = 'user' | 'agent';
}
