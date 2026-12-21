import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { gemini3ProImageRequestResolution } from '../../api/types/Gemini3ProImageRequestResolution';

export const Gemini3ProImageRequestResolution: core.serialization.Schema<
  Gemini3ProImageRequestResolution.Raw,
  ElevenLabs.Gemini3ProImageRequestResolution
> = gemini3ProImageRequestResolution;

export declare namespace Gemini3ProImageRequestResolution {
  export type Raw = '1K' | '2K' | '4K';
}
