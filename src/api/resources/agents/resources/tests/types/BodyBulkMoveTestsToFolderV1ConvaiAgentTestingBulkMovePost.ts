import * as core from '../../../../../../core';

export interface BodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePost {
  /** The IDs of tests or folders to move. */
  entityIds: string[];
  /** The folder to move the entities to. If not set, the entities will be moved to the root folder. */
  moveTo?: string;
}
/**
 * zurg schema for the BodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePost: core.serialization.Schema<
  any,
  BodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePost
> = core.serialization.object({
  entityIds: core.serialization.property(
    'entity_ids',
    core.serialization.list(core.serialization.string()),
  ),
  moveTo: core.serialization.property('move_to', core.serialization.string().optional()),
});
export const bodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePostResponse =
  bodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePost;
export const bodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePostRequest =
  bodyBulkMoveTestsToFolderV1ConvaiAgentTestingBulkMovePost;
