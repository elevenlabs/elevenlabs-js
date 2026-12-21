import * as core from '../../core';
import {
  ChapterContentBlockTtsNodeResponseModel as _ChapterContentBlockTtsNodeResponseModel,
  chapterContentBlockTtsNodeResponseModel,
} from './ChapterContentBlockTtsNodeResponseModel';
import {
  ChapterContentBlockExtendableNodeResponseModel as _ChapterContentBlockExtendableNodeResponseModel,
  chapterContentBlockExtendableNodeResponseModel,
} from './ChapterContentBlockExtendableNodeResponseModel';

export type ChapterContentBlockResponseModelNodesItem =
  | ChapterContentBlockResponseModelNodesItem.TtsNode
  | ChapterContentBlockResponseModelNodesItem.Other;

export namespace ChapterContentBlockResponseModelNodesItem {
  export interface TtsNode extends _ChapterContentBlockTtsNodeResponseModel {
    type: 'tts_node';
  }
  export interface Other extends _ChapterContentBlockExtendableNodeResponseModel {
    type: '_other';
  }
  export type Request =
    | ChapterContentBlockResponseModelNodesItem.TtsNode
    | ChapterContentBlockResponseModelNodesItem.Other;
}

export const chapterContentBlockResponseModelNodesItem: core.serialization.Schema<
  any,
  ChapterContentBlockResponseModelNodesItem
> = core.serialization.union(core.serialization.discriminant('type', 'type'), {
  tts_node: core.serialization.lazyObject(
    () =>
      chapterContentBlockTtsNodeResponseModel as unknown as core.serialization.ObjectSchema<
        any,
        any
      >,
  ),
  _other: core.serialization.lazyObject(
    () =>
      chapterContentBlockExtendableNodeResponseModel as unknown as core.serialization.ObjectSchema<
        any,
        any
      >,
  ),
});
export const chapterContentBlockResponseModelNodesItemResponse =
  chapterContentBlockResponseModelNodesItem;
export const chapterContentBlockResponseModelNodesItemRequest =
  chapterContentBlockResponseModelNodesItem;
