import * as core from '../../../../../../../../core';

export interface BodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPost {
  /** The name of the folder to create */
  name: string;
  /** The ID of the parent folder. If not provided, the folder will be created at the root level. */
  parentFolderId?: string;
}
/**
 * zurg schema for the BodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPost: core.serialization.Schema<
  any,
  BodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPost
> = core.serialization.object({
  name: core.serialization.string(),
  parentFolderId: core.serialization.property(
    'parent_folder_id',
    core.serialization.string().optional(),
  ),
});
export const bodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPostResponse =
  bodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPost;
export const bodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPostRequest =
  bodyCreateAgentTestFolderV1ConvaiAgentTestingFoldersPost;
