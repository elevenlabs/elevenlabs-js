import * as core from '../../../../core';

export const SeparateStemsMusicRequestStemVariationId = {
  TwoStemsV1: 'two_stems_v1',
  SixStemsV1: 'six_stems_v1',
} as const;

export type SeparateStemsMusicRequestStemVariationId =
  (typeof SeparateStemsMusicRequestStemVariationId)[keyof typeof SeparateStemsMusicRequestStemVariationId];

export const separateStemsMusicRequestStemVariationId: core.serialization.Schema<
  any,
  SeparateStemsMusicRequestStemVariationId
> = core.serialization.enum_(['two_stems_v1', 'six_stems_v1']);
