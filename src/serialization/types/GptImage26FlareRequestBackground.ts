import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { gptImage26FlareRequestBackground } from '../../api/types/GptImage26FlareRequestBackground';

export const GptImage26FlareRequestBackground: core.serialization.Schema<
  GptImage26FlareRequestBackground.Raw,
  ElevenLabs.GptImage26FlareRequestBackground
> = gptImage26FlareRequestBackground;

export declare namespace GptImage26FlareRequestBackground {
  export type Raw = 'transparent' | 'opaque' | 'auto';
}
