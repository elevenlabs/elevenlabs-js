import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { separateStemsMusicRequestStemVariationId } from '../../../../api/resources/music/types/SeparateStemsMusicRequestStemVariationId';

export const SeparateStemsMusicRequestStemVariationId: core.serialization.Schema<
  SeparateStemsMusicRequestStemVariationId.Raw,
  ElevenLabs.music.SeparateStemsMusicRequestStemVariationId
> = separateStemsMusicRequestStemVariationId;

export declare namespace SeparateStemsMusicRequestStemVariationId {
  export type Raw = 'two_stems_v1' | 'six_stems_v1';
}
