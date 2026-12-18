import * as core from '../../core';

export interface GetAgentKnowledgebaseSizeResponseModel {
  numberOfPages: number;
}
/**
 * zurg schema for the GetAgentKnowledgebaseSizeResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getAgentKnowledgebaseSizeResponseModel: core.serialization.Schema<
  any,
  GetAgentKnowledgebaseSizeResponseModel
> = core.serialization.object({
  numberOfPages: core.serialization.property('number_of_pages', core.serialization.number()),
});
export const getAgentKnowledgebaseSizeResponseModelResponse =
  getAgentKnowledgebaseSizeResponseModel;
export const getAgentKnowledgebaseSizeResponseModelRequest = getAgentKnowledgebaseSizeResponseModel;
