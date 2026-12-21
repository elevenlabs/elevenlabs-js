import * as core from '../../core';

export const InitializeConnectionMultiText = {
  _: ' ',
} as const;

export type InitializeConnectionMultiText =
  (typeof InitializeConnectionMultiText)[keyof typeof InitializeConnectionMultiText];

export const initializeConnectionMultiText: core.serialization.Schema<
  any,
  InitializeConnectionMultiText
> = core.serialization.stringLiteral(' ');
