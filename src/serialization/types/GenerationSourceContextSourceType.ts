import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { generationSourceContextSourceType } from '../../api/types/GenerationSourceContextSourceType';

export const GenerationSourceContextSourceType: core.serialization.Schema<
  GenerationSourceContextSourceType.Raw,
  ElevenLabs.GenerationSourceContextSourceType
> = generationSourceContextSourceType;

export declare namespace GenerationSourceContextSourceType {
  export type Raw = 'generation';
}
