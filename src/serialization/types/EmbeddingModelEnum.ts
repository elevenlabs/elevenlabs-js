import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { embeddingModelEnum } from '../../api/types/EmbeddingModelEnum';

export const EmbeddingModelEnum: core.serialization.Schema<
  EmbeddingModelEnum.Raw,
  ElevenLabs.EmbeddingModelEnum
> = embeddingModelEnum;

export declare namespace EmbeddingModelEnum {
  export type Raw = 'e5_mistral_7b_instruct' | 'multilingual_e5_large_instruct';
}
