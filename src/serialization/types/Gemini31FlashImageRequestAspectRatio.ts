import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { gemini31FlashImageRequestAspectRatio } from '../../api/types/Gemini31FlashImageRequestAspectRatio';

export const Gemini31FlashImageRequestAspectRatio: core.serialization.Schema<
  Gemini31FlashImageRequestAspectRatio.Raw,
  ElevenLabs.Gemini31FlashImageRequestAspectRatio
> = gemini31FlashImageRequestAspectRatio;

export declare namespace Gemini31FlashImageRequestAspectRatio {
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
    | '21:9'
    | '1:4'
    | '4:1'
    | '1:8'
    | '8:1';
}
