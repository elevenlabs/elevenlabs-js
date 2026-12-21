import * as core from '../../../../../../../../core';

export interface BodyBulkMoveEntitiesToFolderV1ConvaiKnowledgeBaseBulkMovePost {
  /** The ids of documents or folders from the knowledge base. */
  documentIds: string[];
  /** The folder to move the entities to. If not set, the entities will be moved to the root folder. */
  moveTo?: string;
}
/**
 * zurg schema for the BodyBulkMoveEntitiesToFolderV1ConvaiKnowledgeBaseBulkMovePost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyBulkMoveEntitiesToFolderV1ConvaiKnowledgeBaseBulkMovePost: core.serialization.Schema<
  any,
  BodyBulkMoveEntitiesToFolderV1ConvaiKnowledgeBaseBulkMovePost
> = core.serialization.object({
  documentIds: core.serialization.property(
    'document_ids',
    core.serialization.list(core.serialization.string()),
  ),
  moveTo: core.serialization.property('move_to', core.serialization.string().optional()),
});
export const bodyBulkMoveEntitiesToFolderV1ConvaiKnowledgeBaseBulkMovePostResponse =
  bodyBulkMoveEntitiesToFolderV1ConvaiKnowledgeBaseBulkMovePost;
export const bodyBulkMoveEntitiesToFolderV1ConvaiKnowledgeBaseBulkMovePostRequest =
  bodyBulkMoveEntitiesToFolderV1ConvaiKnowledgeBaseBulkMovePost;
