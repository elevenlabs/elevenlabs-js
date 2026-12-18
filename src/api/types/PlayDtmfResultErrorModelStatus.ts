import * as core from '../../core';

export const PlayDtmfResultErrorModelStatus = {
  Error: 'error',
} as const;

export type PlayDtmfResultErrorModelStatus =
  (typeof PlayDtmfResultErrorModelStatus)[keyof typeof PlayDtmfResultErrorModelStatus];

export const playDtmfResultErrorModelStatus: core.serialization.Schema<
  any,
  PlayDtmfResultErrorModelStatus
> = core.serialization.stringLiteral('error');
