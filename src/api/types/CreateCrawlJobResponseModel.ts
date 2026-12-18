import * as core from '../../core';
import { CrawlType, crawlType } from './CrawlType';
import {
  KnowledgeBaseFolderPathSegmentSummaryResponseModel,
  knowledgeBaseFolderPathSegmentSummaryResponseModel,
} from './KnowledgeBaseFolderPathSegmentSummaryResponseModel';

export interface CreateCrawlJobResponseModel {
  id: string;
  type: CrawlType;
  rootFolderId: string;
  status: string;
  createdAt: number;
  /** The folder path segments leading to the root folder, from root to parent folder. */
  folderPath?: KnowledgeBaseFolderPathSegmentSummaryResponseModel[];
}
/**
 * zurg schema for the CreateCrawlJobResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createCrawlJobResponseModel: core.serialization.Schema<
  any,
  CreateCrawlJobResponseModel
> = core.serialization.object({
  id: core.serialization.string(),
  type: core.serialization.lazy(() => crawlType),
  rootFolderId: core.serialization.property('root_folder_id', core.serialization.string()),
  status: core.serialization.string(),
  createdAt: core.serialization.property('created_at', core.serialization.number()),
  folderPath: core.serialization.property(
    'folder_path',
    core.serialization
      .list(core.serialization.lazy(() => knowledgeBaseFolderPathSegmentSummaryResponseModel))
      .optional(),
  ),
});
export const createCrawlJobResponseModelResponse = createCrawlJobResponseModel;
export const createCrawlJobResponseModelRequest = createCrawlJobResponseModel;
