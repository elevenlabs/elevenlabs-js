import * as core from '../../../../../../../../core';
import { BodyGetDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPost } from '../client/requests/BodyGetDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPost';

export type { BodyGetDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPost };
/**
 * zurg schema for the BodyGetDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyGetDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPost =
  core.serialization.object({
    documentIds: core.serialization.property(
      'document_ids',
      core.serialization.list(core.serialization.string()),
    ),
  });
export const getDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPostResponse =
  bodyGetDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPost;
export const getDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPostRequest =
  bodyGetDependentAgentsForMultipleDocumentsV1ConvaiKnowledgeBaseDependentAgentsPost;
