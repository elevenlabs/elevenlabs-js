import * as core from '../../core';
import {
  ReceptionKnowledgeGapStatus,
  receptionKnowledgeGapStatus,
} from './ReceptionKnowledgeGapStatus';

export interface ReceptionConversationKnowledgeGap {
  knowledgeGapId: string;
  /** What the caller asked that the receptionist could not answer. */
  question: string;
  answer: string;
  status: ReceptionKnowledgeGapStatus;
  createdAtUnix: number;
}
/**
 * zurg schema for the ReceptionConversationKnowledgeGap model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionConversationKnowledgeGap: core.serialization.Schema<
  any,
  ReceptionConversationKnowledgeGap
> = core.serialization.object({
  knowledgeGapId: core.serialization.property('knowledge_gap_id', core.serialization.string()),
  question: core.serialization.string(),
  answer: core.serialization.string(),
  status: core.serialization.lazy(() => receptionKnowledgeGapStatus),
  createdAtUnix: core.serialization.property('created_at_unix', core.serialization.number()),
});
export const receptionConversationKnowledgeGapResponse = receptionConversationKnowledgeGap;
export const receptionConversationKnowledgeGapRequest = receptionConversationKnowledgeGap;
