import * as core from '../../core';
import {
  ChapterWithContentResponseModel,
  chapterWithContentResponseModel,
} from './ChapterWithContentResponseModel';

export interface AddChapterResponseModel {
  chapter: ChapterWithContentResponseModel;
}
/**
 * zurg schema for the AddChapterResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const addChapterResponseModel: core.serialization.Schema<any, AddChapterResponseModel> =
  core.serialization.object({
    chapter: core.serialization.lazy(() => chapterWithContentResponseModel),
  });
export const addChapterResponseModelResponse = addChapterResponseModel;
export const addChapterResponseModelRequest = addChapterResponseModel;
