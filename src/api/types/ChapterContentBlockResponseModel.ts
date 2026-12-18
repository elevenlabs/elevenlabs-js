import * as core from '../../core';
import {
  ChapterContentBlockResponseModelNodesItem,
  chapterContentBlockResponseModelNodesItem,
} from './ChapterContentBlockResponseModelNodesItem';

export interface ChapterContentBlockResponseModel {
  blockId: string;
  nodes: ChapterContentBlockResponseModelNodesItem[];
}
/**
 * zurg schema for the ChapterContentBlockResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const chapterContentBlockResponseModel: core.serialization.Schema<
  any,
  ChapterContentBlockResponseModel
> = core.serialization.object({
  blockId: core.serialization.property('block_id', core.serialization.string()),
  nodes: core.serialization.list(
    core.serialization.lazy(() => chapterContentBlockResponseModelNodesItem),
  ),
});
export const chapterContentBlockResponseModelResponse = chapterContentBlockResponseModel;
export const chapterContentBlockResponseModelRequest = chapterContentBlockResponseModel;
