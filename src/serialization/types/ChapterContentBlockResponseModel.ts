import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  chapterContentBlockResponseModelRequest,
  chapterContentBlockResponseModelResponse,
} from '../../api/types/ChapterContentBlockResponseModel';
import type { ChapterContentBlockResponseModelNodesItem } from './ChapterContentBlockResponseModelNodesItem';

export const ChapterContentBlockResponseModel: core.serialization.Schema<
  ChapterContentBlockResponseModel.Raw,
  ElevenLabs.ChapterContentBlockResponseModel
> = chapterContentBlockResponseModelResponse;

export declare namespace ChapterContentBlockResponseModel {
  export interface Raw {
    block_id: string;
    nodes: ChapterContentBlockResponseModelNodesItem.Raw[];
  }
}
