import * as core from '../../core';
import {
  ChapterContentParagraphTtsNodeInputModelType,
  chapterContentParagraphTtsNodeInputModelType,
} from './ChapterContentParagraphTtsNodeInputModelType';

export interface ChapterContentParagraphTtsNodeInputModel {
  type: ChapterContentParagraphTtsNodeInputModelType;
  text: string;
  voiceId: string;
}
/**
 * zurg schema for the ChapterContentParagraphTtsNodeInputModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const chapterContentParagraphTtsNodeInputModel: core.serialization.Schema<
  any,
  ChapterContentParagraphTtsNodeInputModel
> = core.serialization.object({
  type: core.serialization.lazy(() => chapterContentParagraphTtsNodeInputModelType),
  text: core.serialization.string(),
  voiceId: core.serialization.property('voice_id', core.serialization.string()),
});
export const chapterContentParagraphTtsNodeInputModelResponse =
  chapterContentParagraphTtsNodeInputModel;
export const chapterContentParagraphTtsNodeInputModelRequest =
  chapterContentParagraphTtsNodeInputModel;
