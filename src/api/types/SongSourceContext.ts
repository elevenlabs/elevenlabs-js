import * as core from '../../core';

export interface SongSourceContext {
  songId: string;
  chatId?: string;
  title?: string;
  description?: string;
  genres?: string[];
  languages?: string[];
  isExplicit?: boolean;
  bpm?: number;
  generationSettings?: Record<string, unknown>;
}
/**
 * zurg schema for the SongSourceContext model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const songSourceContext: core.serialization.Schema<any, SongSourceContext> =
  core.serialization.object({
    songId: core.serialization.property('song_id', core.serialization.string()),
    chatId: core.serialization.property('chat_id', core.serialization.string().optional()),
    title: core.serialization.string().optional(),
    description: core.serialization.string().optional(),
    genres: core.serialization.list(core.serialization.string()).optional(),
    languages: core.serialization.list(core.serialization.string()).optional(),
    isExplicit: core.serialization.property('is_explicit', core.serialization.boolean().optional()),
    bpm: core.serialization.number().optional(),
    generationSettings: core.serialization.property(
      'generation_settings',
      core.serialization
        .record(core.serialization.string(), core.serialization.unknown())
        .optional(),
    ),
  });
export const songSourceContextResponse = songSourceContext;
export const songSourceContextRequest = songSourceContext;
