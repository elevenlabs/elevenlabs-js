import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { conversationGroupSharingSummaryEveryoneRole } from '../../api/types/ConversationGroupSharingSummaryEveryoneRole';

export const ConversationGroupSharingSummaryEveryoneRole: core.serialization.Schema<
  ConversationGroupSharingSummaryEveryoneRole.Raw,
  ElevenLabs.ConversationGroupSharingSummaryEveryoneRole
> = conversationGroupSharingSummaryEveryoneRole;

export declare namespace ConversationGroupSharingSummaryEveryoneRole {
  export type Raw = 'admin' | 'editor' | 'commenter' | 'viewer';
}
