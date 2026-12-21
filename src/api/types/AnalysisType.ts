import * as core from '../../core';

export const AnalysisType = {
  EvaluationCriteria: 'evaluation_criteria',
  DataCollection: 'data_collection',
} as const;

export type AnalysisType = (typeof AnalysisType)[keyof typeof AnalysisType];

export const analysisType: core.serialization.Schema<any, AnalysisType> = core.serialization.enum_([
  'evaluation_criteria',
  'data_collection',
]);
