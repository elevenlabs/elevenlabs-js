import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  chapterContentBlockExtendableNodeResponseModelRequest,
  chapterContentBlockExtendableNodeResponseModelResponse,
} from '../../api/types/ChapterContentBlockExtendableNodeResponseModel';

export const ChapterContentBlockExtendableNodeResponseModel: core.serialization.Schema<
  ChapterContentBlockExtendableNodeResponseModel.Raw,
  ElevenLabs.ChapterContentBlockExtendableNodeResponseModel
> = chapterContentBlockExtendableNodeResponseModelResponse;

export declare namespace ChapterContentBlockExtendableNodeResponseModel {
  export interface Raw {}
}
