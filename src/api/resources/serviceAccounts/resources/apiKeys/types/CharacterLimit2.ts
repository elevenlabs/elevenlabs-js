import * as core from '../../../../../../core';

export const CharacterLimit2 = {
  Clear: 'clear',
  NoUpdate: 'no_update',
} as const;

export type CharacterLimit2 = (typeof CharacterLimit2)[keyof typeof CharacterLimit2];

export const characterLimit2: core.serialization.Schema<any, CharacterLimit2> =
  core.serialization.enum_(['clear', 'no_update']);
