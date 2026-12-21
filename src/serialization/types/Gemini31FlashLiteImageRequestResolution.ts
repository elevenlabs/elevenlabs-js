import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { gemini31FlashLiteImageRequestResolution } from '../../api/types/Gemini31FlashLiteImageRequestResolution';

export const Gemini31FlashLiteImageRequestResolution: core.serialization.Schema<
  Gemini31FlashLiteImageRequestResolution.Raw,
  ElevenLabs.Gemini31FlashLiteImageRequestResolution
> = gemini31FlashLiteImageRequestResolution;

export declare namespace Gemini31FlashLiteImageRequestResolution {
  export type Raw = '1K';
}
