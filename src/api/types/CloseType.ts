import * as core from '../../core';

export const CloseType = {
  Close: 'close',
} as const;

export type CloseType = (typeof CloseType)[keyof typeof CloseType];

export const closeType: core.serialization.Schema<any, CloseType> =
  core.serialization.stringLiteral('close');
