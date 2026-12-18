import * as core from '../../core';

export const CloseConnectionText = {
  Empty: '',
} as const;

export type CloseConnectionText = (typeof CloseConnectionText)[keyof typeof CloseConnectionText];

export const closeConnectionText: core.serialization.Schema<any, CloseConnectionText> =
  core.serialization.stringLiteral('');
