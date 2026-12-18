import * as core from '../../core';

export const AnalysisItemKind = {
  Evaluation: 'evaluation',
  DataCollection: 'data_collection',
} as const;

export type AnalysisItemKind = (typeof AnalysisItemKind)[keyof typeof AnalysisItemKind];

export const analysisItemKind: core.serialization.Schema<any, AnalysisItemKind> =
  core.serialization.enum_(['evaluation', 'data_collection']);
