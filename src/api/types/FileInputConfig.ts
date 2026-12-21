import * as core from '../../core';

export interface FileInputConfig {
  /** When enabled, users may attach images, PDFs, or text files in chat when the LLM supports multimodal input. */
  enabled?: boolean;
  /** Number of most-recent files kept in memory during a conversation. Older files are summarized and their bytes freed. */
  maxFilesInMemory?: number;
  /** Total files a user can upload in one conversation. Uploads are billed per file. Use -1 for no limit, or a value >= max_files_in_memory. */
  maxFilesPerConversation?: number;
}
/**
 * zurg schema for the FileInputConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const fileInputConfig: core.serialization.Schema<any, FileInputConfig> =
  core.serialization.object({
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
export const fileInputConfigResponse = fileInputConfig;
export const fileInputConfigRequest = fileInputConfig;
