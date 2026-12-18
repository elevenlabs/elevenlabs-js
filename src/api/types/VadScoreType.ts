import * as core from '../../core';

export const VadScoreType = {
  VadScore: 'vad_score',
} as const;

export type VadScoreType = (typeof VadScoreType)[keyof typeof VadScoreType];

export const vadScoreType: core.serialization.Schema<any, VadScoreType> =
  core.serialization.stringLiteral('vad_score');
