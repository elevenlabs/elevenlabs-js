import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { gemini31FlashLiteImageRequestAspectRatio } from '../../api/types/Gemini31FlashLiteImageRequestAspectRatio';

export const Gemini31FlashLiteImageRequestAspectRatio: core.serialization.Schema<
  Gemini31FlashLiteImageRequestAspectRatio.Raw,
  ElevenLabs.Gemini31FlashLiteImageRequestAspectRatio
> = gemini31FlashLiteImageRequestAspectRatio;

export declare namespace Gemini31FlashLiteImageRequestAspectRatio {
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
