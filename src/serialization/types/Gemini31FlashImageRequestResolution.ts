import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { gemini31FlashImageRequestResolution } from '../../api/types/Gemini31FlashImageRequestResolution';

export const Gemini31FlashImageRequestResolution: core.serialization.Schema<
  Gemini31FlashImageRequestResolution.Raw,
  ElevenLabs.Gemini31FlashImageRequestResolution
> = gemini31FlashImageRequestResolution;

export declare namespace Gemini31FlashImageRequestResolution {
  export type Raw = '512' | '1K' | '2K' | '4K';
}
