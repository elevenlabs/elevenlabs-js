import * as core from '../../core';

export const SpellingPatience = {
  Auto: 'auto',
  Off: 'off',
} as const;

export type SpellingPatience = (typeof SpellingPatience)[keyof typeof SpellingPatience];

export const spellingPatience: core.serialization.Schema<any, SpellingPatience> =
  core.serialization.enum_(['auto', 'off']);
