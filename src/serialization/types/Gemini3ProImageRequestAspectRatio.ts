import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { gemini3ProImageRequestAspectRatio } from '../../api/types/Gemini3ProImageRequestAspectRatio';

export const Gemini3ProImageRequestAspectRatio: core.serialization.Schema<
  Gemini3ProImageRequestAspectRatio.Raw,
  ElevenLabs.Gemini3ProImageRequestAspectRatio
> = gemini3ProImageRequestAspectRatio;

export declare namespace Gemini3ProImageRequestAspectRatio {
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
