import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { conversationSummaryMessageModelRole } from '../../api/types/ConversationSummaryMessageModelRole';

export const ConversationSummaryMessageModelRole: core.serialization.Schema<
  ConversationSummaryMessageModelRole.Raw,
  ElevenLabs.ConversationSummaryMessageModelRole
> = conversationSummaryMessageModelRole;

export declare namespace ConversationSummaryMessageModelRole {
  export type Raw = 'user' | 'agent';
}
