import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { generationReferenceType } from '../../api/types/GenerationReferenceType';

export const GenerationReferenceType: core.serialization.Schema<
  GenerationReferenceType.Raw,
  ElevenLabs.GenerationReferenceType
> = generationReferenceType;

export declare namespace GenerationReferenceType {
  export type Raw = 'generation';
}
