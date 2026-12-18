import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { knowledgeBaseToolStatus } from '../../api/types/KnowledgeBaseToolStatus';

export const KnowledgeBaseToolStatus: core.serialization.Schema<
  KnowledgeBaseToolStatus.Raw,
  ElevenLabs.KnowledgeBaseToolStatus
> = knowledgeBaseToolStatus;

export declare namespace KnowledgeBaseToolStatus {
  export type Raw = 'success' | 'no_matching_documents' | 'no_results';
}
