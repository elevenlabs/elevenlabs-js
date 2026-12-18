import * as core from '../../../../../../../../core';

export interface BodyCreateFolderV1ConvaiKnowledgeBaseFolderPost {
  /** A custom, human-readable name for the document. */
  name: string;
  /** If set, the created document or folder will be placed inside the given folder. */
  parentFolderId?: string;
  /** Whether to enable auto-sync for this URL document. */
  enableAutoSync?: boolean;
  /** Whether to automatically remove the document if the URL becomes unavailable. Only applicable when auto-sync is enabled. */
  autoRemove?: boolean;
  /** Minimum frequency (in days) at which the underlying eligible documents are refreshed. The actual interval may be shorter, never longer. Defaults to 7, tightened to the parent folder's frequency if that is stricter. Only applicable when auto-sync is enabled. */
  minimumFrequencyDays?: number;
}
/**
 * zurg schema for the BodyCreateFolderV1ConvaiKnowledgeBaseFolderPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyCreateFolderV1ConvaiKnowledgeBaseFolderPost: core.serialization.Schema<
  any,
  BodyCreateFolderV1ConvaiKnowledgeBaseFolderPost
> = core.serialization.object({
  name: core.serialization.string(),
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
export const bodyCreateFolderV1ConvaiKnowledgeBaseFolderPostResponse =
  bodyCreateFolderV1ConvaiKnowledgeBaseFolderPost;
export const bodyCreateFolderV1ConvaiKnowledgeBaseFolderPostRequest =
  bodyCreateFolderV1ConvaiKnowledgeBaseFolderPost;
