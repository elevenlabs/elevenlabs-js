import * as core from '../../core';

export const IconTheme = {
  Light: 'light',
  Dark: 'dark',
} as const;

export type IconTheme = (typeof IconTheme)[keyof typeof IconTheme];

export const iconTheme: core.serialization.Schema<any, IconTheme> = core.serialization.enum_([
  'light',
  'dark',
]);
