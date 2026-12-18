import * as core from '../../core';

export const RagIndexBatchSuccessfulResponseModelStatus = {
  Success: 'success',
} as const;

export type RagIndexBatchSuccessfulResponseModelStatus =
  (typeof RagIndexBatchSuccessfulResponseModelStatus)[keyof typeof RagIndexBatchSuccessfulResponseModelStatus];

export const ragIndexBatchSuccessfulResponseModelStatus: core.serialization.Schema<
  any,
  RagIndexBatchSuccessfulResponseModelStatus
> = core.serialization.stringLiteral('success');
