import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { knowledgeBaseRagToolStatus } from '../../api/types/KnowledgeBaseRagToolStatus';

export const KnowledgeBaseRagToolStatus: core.serialization.Schema<
  KnowledgeBaseRagToolStatus.Raw,
  ElevenLabs.KnowledgeBaseRagToolStatus
> = knowledgeBaseRagToolStatus;

export declare namespace KnowledgeBaseRagToolStatus {
  export type Raw = 'success' | 'no_documents' | 'no_results';
}
