import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { creatifyAurora2RequestResolution } from '../../api/types/CreatifyAurora2RequestResolution';

export const CreatifyAurora2RequestResolution: core.serialization.Schema<
  CreatifyAurora2RequestResolution.Raw,
  ElevenLabs.CreatifyAurora2RequestResolution
> = creatifyAurora2RequestResolution;

export declare namespace CreatifyAurora2RequestResolution {
  export type Raw = '480p' | '720p' | '1080p' | '2K';
}
