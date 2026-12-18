import * as core from '../../core';
import {
  ChapterContentBlockResponseModel,
  chapterContentBlockResponseModel,
} from './ChapterContentBlockResponseModel';

export interface ChapterContentResponseModel {
  blocks: ChapterContentBlockResponseModel[];
}
/**
 * zurg schema for the ChapterContentResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const chapterContentResponseModel: core.serialization.Schema<
  any,
  ChapterContentResponseModel
> = core.serialization.object({
  blocks: core.serialization.list(core.serialization.lazy(() => chapterContentBlockResponseModel)),
});
export const chapterContentResponseModelResponse = chapterContentResponseModel;
export const chapterContentResponseModelRequest = chapterContentResponseModel;
