import * as core from '../../core';

export const AnalysisPropertyType = {
  Boolean: 'boolean',
  String: 'string',
  Integer: 'integer',
  Number: 'number',
} as const;

export type AnalysisPropertyType = (typeof AnalysisPropertyType)[keyof typeof AnalysisPropertyType];

export const analysisPropertyType: core.serialization.Schema<any, AnalysisPropertyType> =
  core.serialization.enum_(['boolean', 'string', 'integer', 'number']);
