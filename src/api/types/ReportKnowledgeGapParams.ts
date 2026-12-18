import * as core from '../../core';
import {
  ReportKnowledgeGapParamsSmbToolType,
  reportKnowledgeGapParamsSmbToolType,
} from './ReportKnowledgeGapParamsSmbToolType';

export interface ReportKnowledgeGapParams {
  smbToolType?: ReportKnowledgeGapParamsSmbToolType;
}
/**
 * zurg schema for the ReportKnowledgeGapParams model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const reportKnowledgeGapParams: core.serialization.Schema<any, ReportKnowledgeGapParams> =
  core.serialization.object({
    smbToolType: core.serialization.property(
      'smb_tool_type',
      core.serialization.lazy(() => reportKnowledgeGapParamsSmbToolType).optional(),
    ),
  });
export const reportKnowledgeGapParamsResponse = reportKnowledgeGapParams;
export const reportKnowledgeGapParamsRequest = reportKnowledgeGapParams;
