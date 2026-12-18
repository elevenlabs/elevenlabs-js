import * as core from '../../core';
import {
  AnalysisItemAttachmentAction,
  analysisItemAttachmentAction,
} from './AnalysisItemAttachmentAction';

export interface AnalysisItemAttachmentResultData {
  agentId: string;
  branchId: string;
  action: AnalysisItemAttachmentAction;
  changed: boolean;
}
/**
 * zurg schema for the AnalysisItemAttachmentResultData model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const analysisItemAttachmentResultData: core.serialization.Schema<
  any,
  AnalysisItemAttachmentResultData
> = core.serialization.object({
  agentId: core.serialization.property('agent_id', core.serialization.string()),
  branchId: core.serialization.property('branch_id', core.serialization.string()),
  action: core.serialization.lazy(() => analysisItemAttachmentAction),
  changed: core.serialization.boolean(),
});
export const analysisItemAttachmentResultDataResponse = analysisItemAttachmentResultData;
export const analysisItemAttachmentResultDataRequest = analysisItemAttachmentResultData;
