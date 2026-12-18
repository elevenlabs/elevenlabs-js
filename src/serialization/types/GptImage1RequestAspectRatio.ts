import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { gptImage1RequestAspectRatio } from '../../api/types/GptImage1RequestAspectRatio';

export const GptImage1RequestAspectRatio: core.serialization.Schema<
  GptImage1RequestAspectRatio.Raw,
  ElevenLabs.GptImage1RequestAspectRatio
> = gptImage1RequestAspectRatio;

export declare namespace GptImage1RequestAspectRatio {
  export type Raw = '1:1' | '3:2' | '2:3';
}
