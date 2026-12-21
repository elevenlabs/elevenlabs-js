import * as core from '../../core';

export interface AnalysisItemAttachmentDestination {
  agentId: string;
  branchId: string;
}
/**
 * zurg schema for the AnalysisItemAttachmentDestination model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const analysisItemAttachmentDestination: core.serialization.Schema<
  any,
  AnalysisItemAttachmentDestination
> = core.serialization.object({
  agentId: core.serialization.property('agent_id', core.serialization.string()),
  branchId: core.serialization.property('branch_id', core.serialization.string()),
});
export const analysisItemAttachmentDestinationResponse = analysisItemAttachmentDestination;
export const analysisItemAttachmentDestinationRequest = analysisItemAttachmentDestination;
