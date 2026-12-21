import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { gptImage26SunburstRequestBackground } from '../../api/types/GptImage26SunburstRequestBackground';

export const GptImage26SunburstRequestBackground: core.serialization.Schema<
  GptImage26SunburstRequestBackground.Raw,
  ElevenLabs.GptImage26SunburstRequestBackground
> = gptImage26SunburstRequestBackground;

export declare namespace GptImage26SunburstRequestBackground {
  export type Raw = 'transparent' | 'opaque' | 'auto';
}
