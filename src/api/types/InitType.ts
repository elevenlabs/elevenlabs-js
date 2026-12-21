import * as core from '../../core';

export const InitType = {
  Init: 'init',
} as const;

export type InitType = (typeof InitType)[keyof typeof InitType];

export const initType: core.serialization.Schema<any, InitType> =
  core.serialization.stringLiteral('init');
