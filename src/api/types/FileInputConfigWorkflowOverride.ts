import * as core from '../../core';

export interface FileInputConfigWorkflowOverride {
  /** When enabled, users may attach images, PDFs, or text files in chat when the LLM supports multimodal input. */
  enabled?: boolean;
  /** Number of most-recent files kept in memory during a conversation. Older files are summarized and their bytes freed. */
  maxFilesInMemory?: number;
  /** Total files a user can upload in one conversation. Uploads are billed per file. Use -1 for no limit, or a value >= max_files_in_memory. */
  maxFilesPerConversation?: number;
}
/**
 * zurg schema for the FileInputConfigWorkflowOverride model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const fileInputConfigWorkflowOverride: core.serialization.Schema<
  any,
  FileInputConfigWorkflowOverride
> = core.serialization.object({
  enabled: core.serialization.boolean().optional(),
  maxFilesInMemory: core.serialization.property(
    'max_files_in_memory',
    core.serialization.number().optional(),
  ),
  maxFilesPerConversation: core.serialization.property(
    'max_files_per_conversation',
    core.serialization.number().optional(),
  ),
});
export const fileInputConfigWorkflowOverrideResponse = fileInputConfigWorkflowOverride;
export const fileInputConfigWorkflowOverrideRequest = fileInputConfigWorkflowOverride;
