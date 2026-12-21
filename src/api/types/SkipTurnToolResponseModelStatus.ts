import * as core from '../../core';

export const SkipTurnToolResponseModelStatus = {
  Success: 'success',
} as const;

export type SkipTurnToolResponseModelStatus =
  (typeof SkipTurnToolResponseModelStatus)[keyof typeof SkipTurnToolResponseModelStatus];

export const skipTurnToolResponseModelStatus: core.serialization.Schema<
  any,
  SkipTurnToolResponseModelStatus
> = core.serialization.stringLiteral('success');
