import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { realtimeConversationGroupSharingSummaryEveryoneRole } from '../../api/types/RealtimeConversationGroupSharingSummaryEveryoneRole';

export const RealtimeConversationGroupSharingSummaryEveryoneRole: core.serialization.Schema<
  RealtimeConversationGroupSharingSummaryEveryoneRole.Raw,
  ElevenLabs.RealtimeConversationGroupSharingSummaryEveryoneRole
> = realtimeConversationGroupSharingSummaryEveryoneRole;

export declare namespace RealtimeConversationGroupSharingSummaryEveryoneRole {
  export type Raw = 'admin' | 'editor' | 'commenter' | 'viewer';
}
