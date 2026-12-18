import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { gptImage26SunburstRequestModelId } from '../../api/types/GptImage26SunburstRequestModelId';

export const GptImage26SunburstRequestModelId: core.serialization.Schema<
  GptImage26SunburstRequestModelId.Raw,
  ElevenLabs.GptImage26SunburstRequestModelId
> = gptImage26SunburstRequestModelId;

export declare namespace GptImage26SunburstRequestModelId {
  export type Raw = 'gpt-image-2.6-sunburst';
}
