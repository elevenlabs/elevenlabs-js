import * as core from '../../core';
import {
  ChapterContentBlockInputModel,
  chapterContentBlockInputModel,
} from './ChapterContentBlockInputModel';

export interface ChapterContentInputModel {
  blocks: ChapterContentBlockInputModel[];
}
/**
 * zurg schema for the ChapterContentInputModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const chapterContentInputModel: core.serialization.Schema<any, ChapterContentInputModel> =
  core.serialization.object({
    blocks: core.serialization.list(core.serialization.lazy(() => chapterContentBlockInputModel)),
  });
export const chapterContentInputModelResponse = chapterContentInputModel;
export const chapterContentInputModelRequest = chapterContentInputModel;
