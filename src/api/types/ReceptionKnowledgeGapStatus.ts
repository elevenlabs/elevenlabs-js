import * as core from '../../core';

export const ReceptionKnowledgeGapStatus = {
  Open: 'open',
  Answered: 'answered',
  Dismissed: 'dismissed',
} as const;

export type ReceptionKnowledgeGapStatus =
  (typeof ReceptionKnowledgeGapStatus)[keyof typeof ReceptionKnowledgeGapStatus];

export const receptionKnowledgeGapStatus: core.serialization.Schema<
  any,
  ReceptionKnowledgeGapStatus
> = core.serialization.enum_(['open', 'answered', 'dismissed']);
