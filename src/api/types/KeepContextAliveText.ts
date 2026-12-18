import * as core from '../../core';

export const KeepContextAliveText = {
  Empty: '',
} as const;

export type KeepContextAliveText = (typeof KeepContextAliveText)[keyof typeof KeepContextAliveText];

export const keepContextAliveText: core.serialization.Schema<any, KeepContextAliveText> =
  core.serialization.stringLiteral('');
