import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { gptImage1RequestModelId } from '../../api/types/GptImage1RequestModelId';

export const GptImage1RequestModelId: core.serialization.Schema<
  GptImage1RequestModelId.Raw,
  ElevenLabs.GptImage1RequestModelId
> = gptImage1RequestModelId;

export declare namespace GptImage1RequestModelId {
  export type Raw = 'gpt-image-1';
}
