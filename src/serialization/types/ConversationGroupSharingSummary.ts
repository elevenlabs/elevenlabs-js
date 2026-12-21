import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  conversationGroupSharingSummaryRequest,
  conversationGroupSharingSummaryResponse,
} from '../../api/types/ConversationGroupSharingSummary';
import type { ConversationGroupSharingSummaryEveryoneRole } from './ConversationGroupSharingSummaryEveryoneRole';

export const ConversationGroupSharingSummary: core.serialization.Schema<
  ConversationGroupSharingSummary.Raw,
  ElevenLabs.ConversationGroupSharingSummary
> = conversationGroupSharingSummaryResponse;

export declare namespace ConversationGroupSharingSummary {
  export interface Raw {
    people_count: number;
    shared_with_everyone?: boolean | null;
    everyone_role?: ConversationGroupSharingSummaryEveryoneRole.Raw | null;
  }
}
