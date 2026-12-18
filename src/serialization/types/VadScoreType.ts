import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { vadScoreType } from '../../api/types/VadScoreType';

export const VadScoreType: core.serialization.Schema<VadScoreType.Raw, ElevenLabs.VadScoreType> =
  vadScoreType;

export declare namespace VadScoreType {
  export type Raw = 'vad_score';
}
