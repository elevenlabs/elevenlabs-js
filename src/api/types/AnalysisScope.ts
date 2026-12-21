import * as core from '../../core';

export const AnalysisScope = {
  Conversation: 'conversation',
  Agent: 'agent',
} as const;

export type AnalysisScope = (typeof AnalysisScope)[keyof typeof AnalysisScope];

export const analysisScope: core.serialization.Schema<any, AnalysisScope> =
  core.serialization.enum_(['conversation', 'agent']);
