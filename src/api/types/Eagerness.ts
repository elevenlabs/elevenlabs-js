import * as core from '../../core';

export const Eagerness = {
  Low: 'low',
  Medium: 'medium',
  High: 'high',
} as const;

export type Eagerness = (typeof Eagerness)[keyof typeof Eagerness];

export const eagerness: core.serialization.Schema<any, Eagerness> = core.serialization.enum_([
  'low',
  'medium',
  'high',
]);
