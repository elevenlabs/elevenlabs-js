import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getChaptersResponseRequest,
  getChaptersResponseResponse,
} from '../../api/types/GetChaptersResponse';
import type { ChapterResponse } from './ChapterResponse';

export const GetChaptersResponse: core.serialization.Schema<
  GetChaptersResponse.Raw,
  ElevenLabs.GetChaptersResponse
> = getChaptersResponseResponse;

export declare namespace GetChaptersResponse {
  export interface Raw {
    chapters: ChapterResponse.Raw[];
  }
}
