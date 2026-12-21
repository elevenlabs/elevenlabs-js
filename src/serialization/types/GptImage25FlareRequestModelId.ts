import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { gptImage25FlareRequestModelId } from '../../api/types/GptImage25FlareRequestModelId';

export const GptImage25FlareRequestModelId: core.serialization.Schema<
  GptImage25FlareRequestModelId.Raw,
  ElevenLabs.GptImage25FlareRequestModelId
> = gptImage25FlareRequestModelId;

export declare namespace GptImage25FlareRequestModelId {
  export type Raw = 'gpt-image-2.5-flare';
}
