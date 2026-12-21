import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { creatifyAuroraRequestResolution } from '../../api/types/CreatifyAuroraRequestResolution';

export const CreatifyAuroraRequestResolution: core.serialization.Schema<
  CreatifyAuroraRequestResolution.Raw,
  ElevenLabs.CreatifyAuroraRequestResolution
> = creatifyAuroraRequestResolution;

export declare namespace CreatifyAuroraRequestResolution {
  export type Raw = '480p' | '720p';
}
