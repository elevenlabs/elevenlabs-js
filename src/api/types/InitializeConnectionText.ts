import * as core from '../../core';

export const InitializeConnectionText = {
  _: ' ',
} as const;

export type InitializeConnectionText =
  (typeof InitializeConnectionText)[keyof typeof InitializeConnectionText];

export const initializeConnectionText: core.serialization.Schema<any, InitializeConnectionText> =
  core.serialization.stringLiteral(' ');
