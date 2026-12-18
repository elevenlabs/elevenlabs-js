import * as core from '../../core';
import {
  GetPronunciationDictionaryMetadataResponse,
  getPronunciationDictionaryMetadataResponse,
} from './GetPronunciationDictionaryMetadataResponse';

export interface GetPronunciationDictionariesMetadataResponseModel {
  /** A list of pronunciation dictionaries and their metadata. */
  pronunciationDictionaries: GetPronunciationDictionaryMetadataResponse[];
  /** The next cursor to use for pagination. */
  nextCursor?: string;
  /** Whether there are more pronunciation dictionaries to fetch. */
  hasMore: boolean;
}
/**
 * zurg schema for the GetPronunciationDictionariesMetadataResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getPronunciationDictionariesMetadataResponseModel: core.serialization.Schema<
  any,
  GetPronunciationDictionariesMetadataResponseModel
> = core.serialization.object({
  pronunciationDictionaries: core.serialization.property(
    'pronunciation_dictionaries',
    core.serialization.list(
      core.serialization.lazy(() => getPronunciationDictionaryMetadataResponse),
    ),
  ),
  nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
  hasMore: core.serialization.property('has_more', core.serialization.boolean()),
});
export const getPronunciationDictionariesMetadataResponseModelResponse =
  getPronunciationDictionariesMetadataResponseModel;
export const getPronunciationDictionariesMetadataResponseModelRequest =
  getPronunciationDictionariesMetadataResponseModel;
