import * as core from '../../../../../../../../core';

export interface BodyMoveEntityToFolderV1ConvaiKnowledgeBaseDocumentIdMovePost {
  /** The folder to move the entities to. If not set, the entities will be moved to the root folder. */
  moveTo?: string;
}
/**
 * zurg schema for the BodyMoveEntityToFolderV1ConvaiKnowledgeBaseDocumentIdMovePost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyMoveEntityToFolderV1ConvaiKnowledgeBaseDocumentIdMovePost: core.serialization.Schema<
  any,
  BodyMoveEntityToFolderV1ConvaiKnowledgeBaseDocumentIdMovePost
> = core.serialization.object({
  moveTo: core.serialization.property('move_to', core.serialization.string().optional()),
});
export const bodyMoveEntityToFolderV1ConvaiKnowledgeBaseDocumentIdMovePostResponse =
  bodyMoveEntityToFolderV1ConvaiKnowledgeBaseDocumentIdMovePost;
export const bodyMoveEntityToFolderV1ConvaiKnowledgeBaseDocumentIdMovePostRequest =
  bodyMoveEntityToFolderV1ConvaiKnowledgeBaseDocumentIdMovePost;
