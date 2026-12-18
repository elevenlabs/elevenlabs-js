import * as core from '../../../../../../../../core';

export interface BodyCreateUrlDocumentV1ConvaiKnowledgeBaseUrlPost {
  /** URL to a page of documentation that the agent will have access to in order to interact with users. */
  url: string;
  /** A custom, human-readable name for the document. */
  name?: string;
  /** If set, the created document or folder will be placed inside the given folder. */
  parentFolderId?: string;
  /** Whether to enable auto-sync for this URL document. */
  enableAutoSync?: boolean;
  /** Whether to automatically remove the document if the URL becomes unavailable. Only applicable when auto-sync is enabled. */
  autoRemove?: boolean;
  /** Minimum frequency (in days) at which the document is refreshed. The actual interval may be shorter, never longer. Defaults to 7, tightened to the parent folder's frequency if that is stricter. Only applicable when auto-sync is enabled. */
  minimumFrequencyDays?: number;
}
/**
 * zurg schema for the BodyCreateUrlDocumentV1ConvaiKnowledgeBaseUrlPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyCreateUrlDocumentV1ConvaiKnowledgeBaseUrlPost: core.serialization.Schema<
  any,
  BodyCreateUrlDocumentV1ConvaiKnowledgeBaseUrlPost
> = core.serialization.object({
  url: core.serialization.string(),
  name: core.serialization.string().optional(),
  parentFolderId: core.serialization.property(
    'parent_folder_id',
    core.serialization.string().optional(),
  ),
  enableAutoSync: core.serialization.property(
    'enable_auto_sync',
    core.serialization.boolean().optional(),
  ),
  autoRemove: core.serialization.property('auto_remove', core.serialization.boolean().optional()),
  minimumFrequencyDays: core.serialization.property(
    'minimum_frequency_days',
    core.serialization.number().optional(),
  ),
});
export const bodyCreateUrlDocumentV1ConvaiKnowledgeBaseUrlPostResponse =
  bodyCreateUrlDocumentV1ConvaiKnowledgeBaseUrlPost;
export const bodyCreateUrlDocumentV1ConvaiKnowledgeBaseUrlPostRequest =
  bodyCreateUrlDocumentV1ConvaiKnowledgeBaseUrlPost;
