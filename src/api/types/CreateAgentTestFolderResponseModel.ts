import * as core from '../../core';

export interface CreateAgentTestFolderResponseModel {
  id: string;
  name: string;
}
/**
 * zurg schema for the CreateAgentTestFolderResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createAgentTestFolderResponseModel: core.serialization.Schema<
  any,
  CreateAgentTestFolderResponseModel
> = core.serialization.object({
  id: core.serialization.string(),
  name: core.serialization.string(),
});
export const createAgentTestFolderResponseModelResponse = createAgentTestFolderResponseModel;
export const createAgentTestFolderResponseModelRequest = createAgentTestFolderResponseModel;
