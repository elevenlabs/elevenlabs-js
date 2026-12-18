import * as core from '../../core';
import {
  ChapterContentBlockInputModelSubType,
  chapterContentBlockInputModelSubType,
} from './ChapterContentBlockInputModelSubType';
import {
  ChapterContentParagraphTtsNodeInputModel,
  chapterContentParagraphTtsNodeInputModel,
} from './ChapterContentParagraphTtsNodeInputModel';

export interface ChapterContentBlockInputModel {
  subType?: ChapterContentBlockInputModelSubType;
  nodes: ChapterContentParagraphTtsNodeInputModel[];
  blockId?: string;
}
/**
 * zurg schema for the ChapterContentBlockInputModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const chapterContentBlockInputModel: core.serialization.Schema<
  any,
  ChapterContentBlockInputModel
> = core.serialization.object({
  subType: core.serialization.property(
    'sub_type',
    core.serialization.lazy(() => chapterContentBlockInputModelSubType).optional(),
  ),
  nodes: core.serialization.list(
    core.serialization.lazy(() => chapterContentParagraphTtsNodeInputModel),
  ),
  blockId: core.serialization.property('block_id', core.serialization.string().optional()),
});
export const chapterContentBlockInputModelResponse = chapterContentBlockInputModel;
export const chapterContentBlockInputModelRequest = chapterContentBlockInputModel;
