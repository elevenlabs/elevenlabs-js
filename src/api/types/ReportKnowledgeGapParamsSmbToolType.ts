import * as core from '../../core';

export const ReportKnowledgeGapParamsSmbToolType = {
  ReportKnowledgeGap: 'report_knowledge_gap',
} as const;

export type ReportKnowledgeGapParamsSmbToolType =
  (typeof ReportKnowledgeGapParamsSmbToolType)[keyof typeof ReportKnowledgeGapParamsSmbToolType];

export const reportKnowledgeGapParamsSmbToolType: core.serialization.Schema<
  any,
  ReportKnowledgeGapParamsSmbToolType
> = core.serialization.stringLiteral('report_knowledge_gap');
