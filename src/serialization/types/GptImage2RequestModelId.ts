import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { gptImage2RequestModelId } from '../../api/types/GptImage2RequestModelId';

export const GptImage2RequestModelId: core.serialization.Schema<
  GptImage2RequestModelId.Raw,
  ElevenLabs.GptImage2RequestModelId
> = gptImage2RequestModelId;

export declare namespace GptImage2RequestModelId {
  export type Raw = 'gpt-image-2';
}
