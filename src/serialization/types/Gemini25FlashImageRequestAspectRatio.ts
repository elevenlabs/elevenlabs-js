import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { gemini25FlashImageRequestAspectRatio } from '../../api/types/Gemini25FlashImageRequestAspectRatio';

export const Gemini25FlashImageRequestAspectRatio: core.serialization.Schema<
  Gemini25FlashImageRequestAspectRatio.Raw,
  ElevenLabs.Gemini25FlashImageRequestAspectRatio
> = gemini25FlashImageRequestAspectRatio;

export declare namespace Gemini25FlashImageRequestAspectRatio {
  export type Raw =
    | 'auto'
    | '1:1'
    | '2:3'
    | '3:2'
    | '3:4'
    | '4:3'
    | '4:5'
    | '5:4'
    | '9:16'
    | '16:9'
    | '21:9';
}
