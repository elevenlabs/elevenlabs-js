import * as core from '../../core';

export interface KnowledgeBaseFolderPathSegmentSummaryResponseModel {
  id: string;
}
/**
 * zurg schema for the KnowledgeBaseFolderPathSegmentSummaryResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const knowledgeBaseFolderPathSegmentSummaryResponseModel: core.serialization.Schema<
  any,
  KnowledgeBaseFolderPathSegmentSummaryResponseModel
> = core.serialization.object({
  id: core.serialization.string(),
});
export const knowledgeBaseFolderPathSegmentSummaryResponseModelResponse =
  knowledgeBaseFolderPathSegmentSummaryResponseModel;
export const knowledgeBaseFolderPathSegmentSummaryResponseModelRequest =
  knowledgeBaseFolderPathSegmentSummaryResponseModel;
