import * as core from '../../core';
import {
  AgentTestFolderPathSegmentResponseModel,
  agentTestFolderPathSegmentResponseModel,
} from './AgentTestFolderPathSegmentResponseModel';

export interface GetAgentTestFolderResponseModel {
  id: string;
  name: string;
  /** The path from the root folder to the current folder. */
  folderPath?: AgentTestFolderPathSegmentResponseModel[];
  /** The number of direct children (tests and subfolders) in this folder */
  childrenCount?: number;
}
/**
 * zurg schema for the GetAgentTestFolderResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getAgentTestFolderResponseModel: core.serialization.Schema<
  any,
  GetAgentTestFolderResponseModel
> = core.serialization.object({
  id: core.serialization.string(),
  name: core.serialization.string(),
  folderPath: core.serialization.property(
    'folder_path',
    core.serialization
      .list(core.serialization.lazy(() => agentTestFolderPathSegmentResponseModel))
      .optional(),
  ),
  childrenCount: core.serialization.property(
    'children_count',
    core.serialization.number().optional(),
  ),
});
export const getAgentTestFolderResponseModelResponse = getAgentTestFolderResponseModel;
export const getAgentTestFolderResponseModelRequest = getAgentTestFolderResponseModel;
