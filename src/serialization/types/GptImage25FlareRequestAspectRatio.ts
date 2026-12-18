import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { gptImage25FlareRequestAspectRatio } from '../../api/types/GptImage25FlareRequestAspectRatio';

export const GptImage25FlareRequestAspectRatio: core.serialization.Schema<
  GptImage25FlareRequestAspectRatio.Raw,
  ElevenLabs.GptImage25FlareRequestAspectRatio
> = gptImage25FlareRequestAspectRatio;

export declare namespace GptImage25FlareRequestAspectRatio {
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
