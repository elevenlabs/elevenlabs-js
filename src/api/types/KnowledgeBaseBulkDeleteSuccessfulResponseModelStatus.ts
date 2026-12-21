import * as core from '../../core';

export const KnowledgeBaseBulkDeleteSuccessfulResponseModelStatus = {
  Success: 'success',
} as const;

export type KnowledgeBaseBulkDeleteSuccessfulResponseModelStatus =
  (typeof KnowledgeBaseBulkDeleteSuccessfulResponseModelStatus)[keyof typeof KnowledgeBaseBulkDeleteSuccessfulResponseModelStatus];

export const knowledgeBaseBulkDeleteSuccessfulResponseModelStatus: core.serialization.Schema<
  any,
  KnowledgeBaseBulkDeleteSuccessfulResponseModelStatus
> = core.serialization.stringLiteral('success');
