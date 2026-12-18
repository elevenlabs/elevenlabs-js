import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  editChapterResponseModelRequest,
  editChapterResponseModelResponse,
} from '../../api/types/EditChapterResponseModel';
import type { ChapterWithContentResponseModel } from './ChapterWithContentResponseModel';

export const EditChapterResponseModel: core.serialization.Schema<
  EditChapterResponseModel.Raw,
  ElevenLabs.EditChapterResponseModel
> = editChapterResponseModelResponse;

export declare namespace EditChapterResponseModel {
  export interface Raw {
    chapter: ChapterWithContentResponseModel.Raw;
  }
}
