import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { gptImage26FlareRequestModelId } from '../../api/types/GptImage26FlareRequestModelId';

export const GptImage26FlareRequestModelId: core.serialization.Schema<
  GptImage26FlareRequestModelId.Raw,
  ElevenLabs.GptImage26FlareRequestModelId
> = gptImage26FlareRequestModelId;

export declare namespace GptImage26FlareRequestModelId {
  export type Raw = 'gpt-image-2.6-flare';
}
