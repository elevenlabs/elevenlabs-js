import * as core from '../../core';

export interface SongMetadata {
  /** The title of the song */
  title?: string;
  /** The description of the song */
  description?: string;
  /** The genres of the song */
  genres: string[];
  /** The languages of the song */
  languages: string[];
  /** Whether the song is explicit */
  isExplicit?: boolean;
}
/**
 * zurg schema for the SongMetadata model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const songMetadata: core.serialization.Schema<any, SongMetadata> = core.serialization.object(
  {
    title: core.serialization.string().optional(),
    description: core.serialization.string().optional(),
    genres: core.serialization.list(core.serialization.string()),
    languages: core.serialization.list(core.serialization.string()),
    isExplicit: core.serialization.property('is_explicit', core.serialization.boolean().optional()),
  },
);
export const songMetadataResponse = songMetadata;
export const songMetadataRequest = songMetadata;
