import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  addChapterResponseModelRequest,
  addChapterResponseModelResponse,
} from '../../api/types/AddChapterResponseModel';
import type { ChapterWithContentResponseModel } from './ChapterWithContentResponseModel';

export const AddChapterResponseModel: core.serialization.Schema<
  AddChapterResponseModel.Raw,
  ElevenLabs.AddChapterResponseModel
> = addChapterResponseModelResponse;

export declare namespace AddChapterResponseModel {
  export interface Raw {
    chapter: ChapterWithContentResponseModel.Raw;
  }
}
