import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { gptImage25FlareRequestBackground } from '../../api/types/GptImage25FlareRequestBackground';

export const GptImage25FlareRequestBackground: core.serialization.Schema<
  GptImage25FlareRequestBackground.Raw,
  ElevenLabs.GptImage25FlareRequestBackground
> = gptImage25FlareRequestBackground;

export declare namespace GptImage25FlareRequestBackground {
  export type Raw = 'transparent' | 'opaque' | 'auto';
}
