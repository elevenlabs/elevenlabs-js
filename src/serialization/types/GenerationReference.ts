import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  generationReferenceRequest,
  generationReferenceResponse,
} from '../../api/types/GenerationReference';
import type { GenerationReferenceType } from './GenerationReferenceType';

export const GenerationReference: core.serialization.Schema<
  GenerationReference.Raw,
  ElevenLabs.GenerationReference
> = generationReferenceResponse as unknown as core.serialization.Schema<
  GenerationReference.Raw,
  ElevenLabs.GenerationReference
>;

export declare namespace GenerationReference {
  export interface Raw {
    type: GenerationReferenceType.Raw;
    generation_id: string;
  }
}
