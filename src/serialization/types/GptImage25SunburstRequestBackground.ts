import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { gptImage25SunburstRequestBackground } from '../../api/types/GptImage25SunburstRequestBackground';

export const GptImage25SunburstRequestBackground: core.serialization.Schema<
  GptImage25SunburstRequestBackground.Raw,
  ElevenLabs.GptImage25SunburstRequestBackground
> = gptImage25SunburstRequestBackground;

export declare namespace GptImage25SunburstRequestBackground {
  export type Raw = 'transparent' | 'opaque' | 'auto';
}
