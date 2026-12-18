import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { knowledgeBaseBulkDeleteSuccessfulResponseModelStatus } from '../../api/types/KnowledgeBaseBulkDeleteSuccessfulResponseModelStatus';

export const KnowledgeBaseBulkDeleteSuccessfulResponseModelStatus: core.serialization.Schema<
  KnowledgeBaseBulkDeleteSuccessfulResponseModelStatus.Raw,
  ElevenLabs.KnowledgeBaseBulkDeleteSuccessfulResponseModelStatus
> = knowledgeBaseBulkDeleteSuccessfulResponseModelStatus;

export declare namespace KnowledgeBaseBulkDeleteSuccessfulResponseModelStatus {
  export type Raw = 'success';
}
