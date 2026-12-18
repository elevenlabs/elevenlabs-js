import * as core from '../../core';

export interface ReadMetadataChapterDbModel {
  chapterName: string;
  wordCount: number;
  charCount: number;
  startingCharOffset: number;
  hasParsedHtml?: boolean;
  hasSummary?: boolean;
  durationSeconds?: number;
  fileNumber?: string;
  isFallbackName?: boolean;
  chapterId?: string;
}
/**
 * zurg schema for the ReadMetadataChapterDbModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const readMetadataChapterDbModel: core.serialization.Schema<
  any,
  ReadMetadataChapterDbModel
> = core.serialization.object({
  chapterName: core.serialization.property('chapter_name', core.serialization.string()),
  wordCount: core.serialization.property('word_count', core.serialization.number()),
  charCount: core.serialization.property('char_count', core.serialization.number()),
  startingCharOffset: core.serialization.property(
    'starting_char_offset',
    core.serialization.number(),
  ),
  hasParsedHtml: core.serialization.property(
    'has_parsed_html',
    core.serialization.boolean().optional(),
  ),
  hasSummary: core.serialization.property('has_summary', core.serialization.boolean().optional()),
  durationSeconds: core.serialization.property(
    'duration_seconds',
    core.serialization.number().optional(),
  ),
  fileNumber: core.serialization.property('file_number', core.serialization.string().optional()),
  isFallbackName: core.serialization.property(
    'is_fallback_name',
    core.serialization.boolean().optional(),
  ),
  chapterId: core.serialization.property('chapter_id', core.serialization.string().optional()),
});
export const readMetadataChapterDbModelResponse = readMetadataChapterDbModel;
export const readMetadataChapterDbModelRequest = readMetadataChapterDbModel;
