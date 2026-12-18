import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingLanguageListResponseRequest,
  dubbingLanguageListResponseResponse,
} from '../../api/types/DubbingLanguageListResponse';
import type { DubbingLanguageResponse } from './DubbingLanguageResponse';

export const DubbingLanguageListResponse: core.serialization.Schema<
  DubbingLanguageListResponse.Raw,
  ElevenLabs.DubbingLanguageListResponse
> = dubbingLanguageListResponseResponse;

export declare namespace DubbingLanguageListResponse {
  export interface Raw {
    languages: DubbingLanguageResponse.Raw[];
    next_cursor?: string | null;
  }
}
