import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  realtimeConversationGroupSharingSummaryRequest,
  realtimeConversationGroupSharingSummaryResponse,
} from '../../api/types/RealtimeConversationGroupSharingSummary';
import type { RealtimeConversationGroupSharingSummaryEveryoneRole } from './RealtimeConversationGroupSharingSummaryEveryoneRole';

export const RealtimeConversationGroupSharingSummary: core.serialization.Schema<
  RealtimeConversationGroupSharingSummary.Raw,
  ElevenLabs.RealtimeConversationGroupSharingSummary
> = realtimeConversationGroupSharingSummaryResponse;

export declare namespace RealtimeConversationGroupSharingSummary {
  export interface Raw {
    people_count: number;
    shared_with_everyone?: boolean | null;
    everyone_role?: RealtimeConversationGroupSharingSummaryEveryoneRole.Raw | null;
  }
}
