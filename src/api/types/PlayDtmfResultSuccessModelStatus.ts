import * as core from '../../core';

export const PlayDtmfResultSuccessModelStatus = {
  Success: 'success',
} as const;

export type PlayDtmfResultSuccessModelStatus =
  (typeof PlayDtmfResultSuccessModelStatus)[keyof typeof PlayDtmfResultSuccessModelStatus];

export const playDtmfResultSuccessModelStatus: core.serialization.Schema<
  any,
  PlayDtmfResultSuccessModelStatus
> = core.serialization.stringLiteral('success');
