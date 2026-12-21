import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  readMetadataChapterDbModelRequest,
  readMetadataChapterDbModelResponse,
} from '../../api/types/ReadMetadataChapterDbModel';

export const ReadMetadataChapterDbModel: core.serialization.Schema<
  ReadMetadataChapterDbModel.Raw,
  ElevenLabs.ReadMetadataChapterDbModel
> = readMetadataChapterDbModelResponse;

export declare namespace ReadMetadataChapterDbModel {
  export interface Raw {
    chapter_name: string;
    word_count: number;
    char_count: number;
    starting_char_offset: number;
    has_parsed_html?: boolean | null;
    has_summary?: boolean | null;
    duration_seconds?: number | null;
    file_number?: string | null;
    is_fallback_name?: boolean | null;
    chapter_id?: string | null;
  }
}
