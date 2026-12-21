import * as core from '../../core';

export const RagIndexStatus = {
  New: 'new',
  Created: 'created',
  Processing: 'processing',
  Failed: 'failed',
  Succeeded: 'succeeded',
  RagLimitExceeded: 'rag_limit_exceeded',
  DocumentTooSmall: 'document_too_small',
  CannotIndexFolder: 'cannot_index_folder',
} as const;

export type RagIndexStatus = (typeof RagIndexStatus)[keyof typeof RagIndexStatus];

export const ragIndexStatus: core.serialization.Schema<any, RagIndexStatus> =
  core.serialization.enum_([
    'new',
    'created',
    'processing',
    'failed',
    'succeeded',
    'rag_limit_exceeded',
    'document_too_small',
    'cannot_index_folder',
  ]);
