import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { gptImage15RequestModelId } from '../../api/types/GptImage15RequestModelId';

export const GptImage15RequestModelId: core.serialization.Schema<
  GptImage15RequestModelId.Raw,
  ElevenLabs.GptImage15RequestModelId
> = gptImage15RequestModelId;

export declare namespace GptImage15RequestModelId {
  export type Raw = 'gpt-image-1.5';
}
