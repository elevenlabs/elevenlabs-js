import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { gptImage15RequestAspectRatio } from '../../api/types/GptImage15RequestAspectRatio';

export const GptImage15RequestAspectRatio: core.serialization.Schema<
  GptImage15RequestAspectRatio.Raw,
  ElevenLabs.GptImage15RequestAspectRatio
> = gptImage15RequestAspectRatio;

export declare namespace GptImage15RequestAspectRatio {
  export type Raw = '1:1' | '3:2' | '2:3';
}
