import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  chapterContentBlockResponseModelNodesItemRequest,
  chapterContentBlockResponseModelNodesItemResponse,
} from '../../api/types/ChapterContentBlockResponseModelNodesItem';
import type { ChapterContentBlockExtendableNodeResponseModel as _ChapterContentBlockExtendableNodeResponseModel } from './ChapterContentBlockExtendableNodeResponseModel';
import type { ChapterContentBlockTtsNodeResponseModel as _ChapterContentBlockTtsNodeResponseModel } from './ChapterContentBlockTtsNodeResponseModel';

export const ChapterContentBlockResponseModelNodesItem: core.serialization.Schema<
  ChapterContentBlockResponseModelNodesItem.Raw,
  ElevenLabs.ChapterContentBlockResponseModelNodesItem
> = chapterContentBlockResponseModelNodesItemResponse;

export declare namespace ChapterContentBlockResponseModelNodesItem {
  export type Raw =
    | ChapterContentBlockResponseModelNodesItem.TtsNode
    | ChapterContentBlockResponseModelNodesItem.Other;

  export interface TtsNode extends _ChapterContentBlockTtsNodeResponseModel.Raw {
    type: 'tts_node';
  }
  export interface Other extends _ChapterContentBlockExtendableNodeResponseModel.Raw {
    type: '_other';
  }
}
