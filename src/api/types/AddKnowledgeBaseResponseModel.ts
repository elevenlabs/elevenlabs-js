import * as core from '../../core';
import {
  KnowledgeBaseFolderPathSegmentSummaryResponseModel,
  knowledgeBaseFolderPathSegmentSummaryResponseModel,
} from './KnowledgeBaseFolderPathSegmentSummaryResponseModel';

export interface AddKnowledgeBaseResponseModel {
  id: string;
  name: string;
  /** The folder path segments leading to this entity, from root to parent folder. */
  folderPath?: KnowledgeBaseFolderPathSegmentSummaryResponseModel[];
}
/**
 * zurg schema for the AddKnowledgeBaseResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const addKnowledgeBaseResponseModel: core.serialization.Schema<
  any,
  AddKnowledgeBaseResponseModel
> = core.serialization.object({
  id: core.serialization.string(),
  name: core.serialization.string(),
  folderPath: core.serialization.property(
    'folder_path',
    core.serialization
      .list(core.serialization.lazy(() => knowledgeBaseFolderPathSegmentSummaryResponseModel))
      .optional(),
  ),
});
export const addKnowledgeBaseResponseModelResponse = addKnowledgeBaseResponseModel;
export const addKnowledgeBaseResponseModelRequest = addKnowledgeBaseResponseModel;
