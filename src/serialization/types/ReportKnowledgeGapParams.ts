import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  reportKnowledgeGapParamsRequest,
  reportKnowledgeGapParamsResponse,
} from '../../api/types/ReportKnowledgeGapParams';
import type { ReportKnowledgeGapParamsSmbToolType } from './ReportKnowledgeGapParamsSmbToolType';

export const ReportKnowledgeGapParams: core.serialization.Schema<
  ReportKnowledgeGapParams.Raw,
  ElevenLabs.ReportKnowledgeGapParams
> = reportKnowledgeGapParamsResponse;

export declare namespace ReportKnowledgeGapParams {
  export interface Raw {
    smb_tool_type?: ReportKnowledgeGapParamsSmbToolType.Raw | null;
  }
}
