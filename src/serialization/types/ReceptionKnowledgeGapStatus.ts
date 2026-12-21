import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { receptionKnowledgeGapStatus } from '../../api/types/ReceptionKnowledgeGapStatus';

export const ReceptionKnowledgeGapStatus: core.serialization.Schema<
  ReceptionKnowledgeGapStatus.Raw,
  ElevenLabs.ReceptionKnowledgeGapStatus
> = receptionKnowledgeGapStatus;

export declare namespace ReceptionKnowledgeGapStatus {
  export type Raw = 'open' | 'answered' | 'dismissed';
}
