import * as core from '../../core';
import {
  ChapterWithContentResponseModel,
  chapterWithContentResponseModel,
} from './ChapterWithContentResponseModel';

export interface EditChapterResponseModel {
  chapter: ChapterWithContentResponseModel;
}
/**
 * zurg schema for the EditChapterResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const editChapterResponseModel: core.serialization.Schema<any, EditChapterResponseModel> =
  core.serialization.object({
    chapter: core.serialization.lazy(() => chapterWithContentResponseModel),
  });
export const editChapterResponseModelResponse = editChapterResponseModel;
export const editChapterResponseModelRequest = editChapterResponseModel;
