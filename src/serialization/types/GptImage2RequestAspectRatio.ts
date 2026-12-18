import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { gptImage2RequestAspectRatio } from '../../api/types/GptImage2RequestAspectRatio';

export const GptImage2RequestAspectRatio: core.serialization.Schema<
  GptImage2RequestAspectRatio.Raw,
  ElevenLabs.GptImage2RequestAspectRatio
> = gptImage2RequestAspectRatio;

export declare namespace GptImage2RequestAspectRatio {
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
