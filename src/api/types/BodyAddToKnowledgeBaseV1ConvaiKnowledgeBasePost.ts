import * as core from '../../core';

export interface BodyAddToKnowledgeBaseV1ConvaiKnowledgeBasePost {
  /** A custom, human-readable name for the document. */
  name?: string;
  /** URL to a page of documentation that the agent will have access to in order to interact with users. */
  url?: string;
  /** Documentation that the agent will have access to in order to interact with users. */
  file?: string;
}
/**
 * zurg schema for the BodyAddToKnowledgeBaseV1ConvaiKnowledgeBasePost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyAddToKnowledgeBaseV1ConvaiKnowledgeBasePost: core.serialization.Schema<
  any,
  BodyAddToKnowledgeBaseV1ConvaiKnowledgeBasePost
> = core.serialization.object({
  name: core.serialization.string().optional(),
  url: core.serialization.string().optional(),
  file: core.serialization.string().optional(),
});
export const bodyAddToKnowledgeBaseV1ConvaiKnowledgeBasePostResponse =
  bodyAddToKnowledgeBaseV1ConvaiKnowledgeBasePost;
export const bodyAddToKnowledgeBaseV1ConvaiKnowledgeBasePostRequest =
  bodyAddToKnowledgeBaseV1ConvaiKnowledgeBasePost;
