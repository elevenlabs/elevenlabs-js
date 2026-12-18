import * as core from '../../../../../../../../core';

export interface BodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPost {
  /** Text content to be added to the knowledge base. */
  text: string;
  /** A custom, human-readable name for the document. */
  name?: string;
  /** If set, the created document or folder will be placed inside the given folder. */
  parentFolderId?: string;
}
/**
 * zurg schema for the BodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPost: core.serialization.Schema<
  any,
  BodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPost
> = core.serialization.object({
  text: core.serialization.string(),
  name: core.serialization.string().optional(),
  parentFolderId: core.serialization.property(
    'parent_folder_id',
    core.serialization.string().optional(),
  ),
});
export const bodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPostResponse =
  bodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPost;
export const bodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPostRequest =
  bodyCreateTextDocumentV1ConvaiKnowledgeBaseTextPost;
