import * as core from '../../core';

export const AnalysisItemSource = {
  User: 'user',
  System: 'system',
} as const;

export type AnalysisItemSource = (typeof AnalysisItemSource)[keyof typeof AnalysisItemSource];

export const analysisItemSource: core.serialization.Schema<any, AnalysisItemSource> =
  core.serialization.enum_(['user', 'system']);
