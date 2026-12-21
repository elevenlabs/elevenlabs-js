import * as core from '../../core';
import { DubbingMediaMetadata, dubbingMediaMetadata } from './DubbingMediaMetadata';

export interface DubbingMetadataResponse {
  /** The ID of the dubbing project. */
  dubbingId: string;
  /** The name of the dubbing project. */
  name: string;
  /** The state this dub is in. */
  status: string;
  /** Once dubbing has completed, the ISO-639-1 code of the original media's source language. */
  sourceLanguage?: string;
  /** The ISO-639-1 code of the languages this media has been dubbed into. */
  targetLanguages: string[];
  /** Whether this dubbing project is editable in Dubbing Studio. */
  editable?: boolean;
  /** Timestamp this dub was created. */
  createdAt: Date;
  /** Metadata, such as the length in seconds and content type, of the dubbed content. */
  mediaMetadata?: DubbingMediaMetadata;
  /** Error message indicate, if this dub has failed, what happened. */
  error?: string;
}
/**
 * zurg schema for the DubbingMetadataResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingMetadataResponse: core.serialization.Schema<any, DubbingMetadataResponse> =
  core.serialization.object({
    dubbingId: core.serialization.property('dubbing_id', core.serialization.string()),
    name: core.serialization.string(),
    status: core.serialization.string(),
    sourceLanguage: core.serialization.property(
      'source_language',
      core.serialization.string().optional(),
    ),
    targetLanguages: core.serialization.property(
      'target_languages',
      core.serialization.list(core.serialization.string()),
    ),
    editable: core.serialization.boolean().optional(),
    createdAt: core.serialization.property('created_at', core.serialization.date()),
    mediaMetadata: core.serialization.property(
      'media_metadata',
      core.serialization.lazy(() => dubbingMediaMetadata).optional(),
    ),
    error: core.serialization.string().optional(),
  });
export const dubbingMetadataResponseResponse = dubbingMetadataResponse;
export const dubbingMetadataResponseRequest = dubbingMetadataResponse;
