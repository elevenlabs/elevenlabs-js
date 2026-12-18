import * as core from '../../core';

/**
 * Metadata about the project's source media.
 */
export interface DubbingSourceMediaInfo {
  /** Original filename of the uploaded source media (null for URL sources). */
  filename?: string;
  /** Duration of the source media, in seconds. */
  durationS?: number;
  /** Whether the source media contains a video stream. */
  hasVideo?: boolean;
  /** MIME type of the uploaded source media (null for URL sources). */
  mimeType?: string;
}
/**
 * zurg schema for the DubbingSourceMediaInfo model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingSourceMediaInfo: core.serialization.Schema<any, DubbingSourceMediaInfo> =
  core.serialization.object({
    filename: core.serialization.string().optional(),
    durationS: core.serialization.property('duration_s', core.serialization.number().optional()),
    hasVideo: core.serialization.property('has_video', core.serialization.boolean().optional()),
    mimeType: core.serialization.property('mime_type', core.serialization.string().optional()),
  });
export const dubbingSourceMediaInfoResponse = dubbingSourceMediaInfo;
export const dubbingSourceMediaInfoRequest = dubbingSourceMediaInfo;
