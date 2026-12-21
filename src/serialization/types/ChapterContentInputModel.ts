import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  chapterContentInputModelRequest,
  chapterContentInputModelResponse,
} from '../../api/types/ChapterContentInputModel';
import type { ChapterContentBlockInputModel } from './ChapterContentBlockInputModel';

export const ChapterContentInputModel: core.serialization.Schema<
  ChapterContentInputModel.Raw,
  ElevenLabs.ChapterContentInputModel
> = chapterContentInputModelResponse;

export declare namespace ChapterContentInputModel {
  export interface Raw {
    blocks: ChapterContentBlockInputModel.Raw[];
  }
}
