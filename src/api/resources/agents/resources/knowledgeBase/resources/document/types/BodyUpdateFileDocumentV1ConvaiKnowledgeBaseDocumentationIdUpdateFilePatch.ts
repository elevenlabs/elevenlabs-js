import * as core from '../../../../../../../../core';

export interface BodyUpdateFileDocumentV1ConvaiKnowledgeBaseDocumentationIdUpdateFilePatch {
  /** Documentation that the agent will have access to in order to interact with users. */
  file: core.file.Uploadable;
}
/**
 * zurg schema for the BodyUpdateFileDocumentV1ConvaiKnowledgeBaseDocumentationIdUpdateFilePatch model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyUpdateFileDocumentV1ConvaiKnowledgeBaseDocumentationIdUpdateFilePatch: core.serialization.Schema<
  any,
  BodyUpdateFileDocumentV1ConvaiKnowledgeBaseDocumentationIdUpdateFilePatch
> = core.serialization.object({
  file: core.serialization.unknown() as unknown as core.serialization.Schema<
    core.file.Uploadable,
    core.file.Uploadable
  >,
});
export const bodyUpdateFileDocumentV1ConvaiKnowledgeBaseDocumentationIdUpdateFilePatchResponse =
  bodyUpdateFileDocumentV1ConvaiKnowledgeBaseDocumentationIdUpdateFilePatch;
export const bodyUpdateFileDocumentV1ConvaiKnowledgeBaseDocumentationIdUpdateFilePatchRequest =
  bodyUpdateFileDocumentV1ConvaiKnowledgeBaseDocumentationIdUpdateFilePatch;
