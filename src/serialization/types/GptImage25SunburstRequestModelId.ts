import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { gptImage25SunburstRequestModelId } from '../../api/types/GptImage25SunburstRequestModelId';

export const GptImage25SunburstRequestModelId: core.serialization.Schema<
  GptImage25SunburstRequestModelId.Raw,
  ElevenLabs.GptImage25SunburstRequestModelId
> = gptImage25SunburstRequestModelId;

export declare namespace GptImage25SunburstRequestModelId {
  export type Raw = 'gpt-image-2.5-sunburst';
}
