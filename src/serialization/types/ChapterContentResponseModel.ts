import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  chapterContentResponseModelRequest,
  chapterContentResponseModelResponse,
} from '../../api/types/ChapterContentResponseModel';
import type { ChapterContentBlockResponseModel } from './ChapterContentBlockResponseModel';

export const ChapterContentResponseModel: core.serialization.Schema<
  ChapterContentResponseModel.Raw,
  ElevenLabs.ChapterContentResponseModel
> = chapterContentResponseModelResponse;

export declare namespace ChapterContentResponseModel {
  export interface Raw {
    blocks: ChapterContentBlockResponseModel.Raw[];
  }
}
