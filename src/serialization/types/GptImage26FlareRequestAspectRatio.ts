import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { gptImage26FlareRequestAspectRatio } from '../../api/types/GptImage26FlareRequestAspectRatio';

export const GptImage26FlareRequestAspectRatio: core.serialization.Schema<
  GptImage26FlareRequestAspectRatio.Raw,
  ElevenLabs.GptImage26FlareRequestAspectRatio
> = gptImage26FlareRequestAspectRatio;

export declare namespace GptImage26FlareRequestAspectRatio {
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
