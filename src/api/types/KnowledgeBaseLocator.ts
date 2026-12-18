import * as core from '../../core';
import { KnowledgeBaseDocumentType, knowledgeBaseDocumentType } from './KnowledgeBaseDocumentType';
import { DocumentUsageModeEnum, documentUsageModeEnum } from './DocumentUsageModeEnum';

export interface KnowledgeBaseLocator {
  type: KnowledgeBaseDocumentType;
  /** The name of the knowledge base */
  name: string;
  /** The ID of the knowledge base */
  id: string;
  usageMode?: DocumentUsageModeEnum;
}
/**
 * zurg schema for the KnowledgeBaseLocator model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const knowledgeBaseLocator: core.serialization.Schema<any, KnowledgeBaseLocator> =
  core.serialization.object({
    type: core.serialization.lazy(() => knowledgeBaseDocumentType),
    name: core.serialization.string(),
    id: core.serialization.string(),
    usageMode: core.serialization.property(
      'usage_mode',
      core.serialization.lazy(() => documentUsageModeEnum).optional(),
    ),
  });
export const knowledgeBaseLocatorResponse = knowledgeBaseLocator;
export const knowledgeBaseLocatorRequest = knowledgeBaseLocator;
