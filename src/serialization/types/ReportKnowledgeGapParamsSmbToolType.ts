import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { reportKnowledgeGapParamsSmbToolType } from '../../api/types/ReportKnowledgeGapParamsSmbToolType';

export const ReportKnowledgeGapParamsSmbToolType: core.serialization.Schema<
  ReportKnowledgeGapParamsSmbToolType.Raw,
  ElevenLabs.ReportKnowledgeGapParamsSmbToolType
> = reportKnowledgeGapParamsSmbToolType;

export declare namespace ReportKnowledgeGapParamsSmbToolType {
  export type Raw = 'report_knowledge_gap';
}
