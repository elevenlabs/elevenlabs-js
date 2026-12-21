import * as core from '../../core';

export const EndCallToolResultModelStatus = {
  Success: 'success',
} as const;

export type EndCallToolResultModelStatus =
  (typeof EndCallToolResultModelStatus)[keyof typeof EndCallToolResultModelStatus];

export const endCallToolResultModelStatus: core.serialization.Schema<
  any,
  EndCallToolResultModelStatus
> = core.serialization.stringLiteral('success');
