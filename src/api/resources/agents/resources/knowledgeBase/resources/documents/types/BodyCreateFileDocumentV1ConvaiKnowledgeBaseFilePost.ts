import * as core from '../../../../../../../../core';

export interface BodyCreateFileDocumentV1ConvaiKnowledgeBaseFilePost {
  /** Documentation that the agent will have access to in order to interact with users. */
  file: core.file.Uploadable;
  /** A custom, human-readable name for the document. */
  name?: string;
  /** If set, the created document or folder will be placed inside the given folder. */
  parentFolderId?: string;
}
/**
 * zurg schema for the BodyCreateFileDocumentV1ConvaiKnowledgeBaseFilePost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyCreateFileDocumentV1ConvaiKnowledgeBaseFilePost: core.serialization.Schema<
  any,
  BodyCreateFileDocumentV1ConvaiKnowledgeBaseFilePost
> = core.serialization.object({
  file: core.serialization.unknown() as unknown as core.serialization.Schema<
    core.file.Uploadable,
    core.file.Uploadable
  >,
  name: core.serialization.string().optional(),
  parentFolderId: core.serialization.property(
    'parent_folder_id',
    core.serialization.string().optional(),
  ),
});
export const bodyCreateFileDocumentV1ConvaiKnowledgeBaseFilePostResponse =
  bodyCreateFileDocumentV1ConvaiKnowledgeBaseFilePost;
export const bodyCreateFileDocumentV1ConvaiKnowledgeBaseFilePostRequest =
  bodyCreateFileDocumentV1ConvaiKnowledgeBaseFilePost;
