import * as core from '../../core';

export const KeytermsUpdateRejectedReason = {
  TooManyTerms: 'too_many_terms',
  TooManyCharacters: 'too_many_characters',
  InvalidKeyterm: 'invalid_keyterm',
} as const;

export type KeytermsUpdateRejectedReason =
  (typeof KeytermsUpdateRejectedReason)[keyof typeof KeytermsUpdateRejectedReason];

export const keytermsUpdateRejectedReason: core.serialization.Schema<
  any,
  KeytermsUpdateRejectedReason
> = core.serialization.enum_(['too_many_terms', 'too_many_characters', 'invalid_keyterm']);
