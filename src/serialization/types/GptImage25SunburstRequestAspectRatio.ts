import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { gptImage25SunburstRequestAspectRatio } from '../../api/types/GptImage25SunburstRequestAspectRatio';

export const GptImage25SunburstRequestAspectRatio: core.serialization.Schema<
  GptImage25SunburstRequestAspectRatio.Raw,
  ElevenLabs.GptImage25SunburstRequestAspectRatio
> = gptImage25SunburstRequestAspectRatio;

export declare namespace GptImage25SunburstRequestAspectRatio {
  export type Raw =
    | 'auto'
    | '1:1'
    | '4:5'
    | '5:4'
    | '3:4'
    | '4:3'
    | '2:3'
    | '3:2'
    | '1:2'
    | '2:1'
    | '9:16'
    | '16:9'
    | '21:9'
    | '1:3'
    | '3:1';
}
