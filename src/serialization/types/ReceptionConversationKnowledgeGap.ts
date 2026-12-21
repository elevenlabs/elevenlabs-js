import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  receptionConversationKnowledgeGapRequest,
  receptionConversationKnowledgeGapResponse,
} from '../../api/types/ReceptionConversationKnowledgeGap';
import type { ReceptionKnowledgeGapStatus } from './ReceptionKnowledgeGapStatus';

export const ReceptionConversationKnowledgeGap: core.serialization.Schema<
  ReceptionConversationKnowledgeGap.Raw,
  ElevenLabs.ReceptionConversationKnowledgeGap
> = receptionConversationKnowledgeGapResponse;

export declare namespace ReceptionConversationKnowledgeGap {
  export interface Raw {
    knowledge_gap_id: string;
    question: string;
    answer: string;
    status: ReceptionKnowledgeGapStatus.Raw;
    created_at_unix: number;
  }
}
