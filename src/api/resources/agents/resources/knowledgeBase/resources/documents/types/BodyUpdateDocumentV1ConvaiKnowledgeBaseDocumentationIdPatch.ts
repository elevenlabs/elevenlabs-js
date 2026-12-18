import * as core from '../../../../../../../../core';

export interface BodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatch {
  /** A custom, human-readable name for the document. */
  name?: string;
  /** Updated content for the document. Only supported for text documents, URL documents with auto-sync disabled, and file documents that are not synced from an external source. */
  content?: string;
  /** Whether the document or folder is refreshed automatically. Only applicable to URL documents, folders, and externally-synced files. Leave unset to keep the current value. */
  enableAutoSync?: boolean;
  /** Whether to automatically remove the document once its source is no longer available. Only applicable when auto-sync is enabled. Leave unset to keep the current value. */
  autoRemove?: boolean;
  /** Minimum frequency (in days) at which the document is refreshed. The actual interval may be shorter, never longer. Only applicable when auto-sync is enabled. Leave unset to keep the current value. */
  minimumFrequencyDays?: number;
  /** Folders only. When true, items already in the folder are only tightened to stay at least as strict as the folder, and keep any setting that is stricter than the folder's. When false, they are set to exactly the folder's auto-sync settings. Ignored for externally synced folders, whose contents always follow the folder's schedule. */
  tightenOnly?: boolean;
}
/**
 * zurg schema for the BodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatch model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatch: core.serialization.Schema<
  any,
  BodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatch
> = core.serialization.object({
  name: core.serialization.string().optional(),
  content: core.serialization.string().optional(),
  enableAutoSync: core.serialization.property(
    'enable_auto_sync',
    core.serialization.boolean().optional(),
  ),
  autoRemove: core.serialization.property('auto_remove', core.serialization.boolean().optional()),
  minimumFrequencyDays: core.serialization.property(
    'minimum_frequency_days',
    core.serialization.number().optional(),
  ),
  tightenOnly: core.serialization.property('tighten_only', core.serialization.boolean().optional()),
});
export const bodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatchResponse =
  bodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatch;
export const bodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatchRequest =
  bodyUpdateDocumentV1ConvaiKnowledgeBaseDocumentationIdPatch;
