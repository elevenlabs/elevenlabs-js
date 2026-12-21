import * as core from '../../core';

export const Verbosity = {
  Auto: 'auto',
  Concise: 'concise',
  Thorough: 'thorough',
} as const;

export type Verbosity = (typeof Verbosity)[keyof typeof Verbosity];

export const verbosity: core.serialization.Schema<any, Verbosity> = core.serialization.enum_([
  'auto',
  'concise',
  'thorough',
]);
