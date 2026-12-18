import * as core from '../../core';

export const BatchFailureResponseModelStatus = {
  Failure: 'failure',
} as const;

export type BatchFailureResponseModelStatus =
  (typeof BatchFailureResponseModelStatus)[keyof typeof BatchFailureResponseModelStatus];

export const batchFailureResponseModelStatus: core.serialization.Schema<
  any,
  BatchFailureResponseModelStatus
> = core.serialization.stringLiteral('failure');
