import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingProjectListResponseRequest,
  dubbingProjectListResponseResponse,
} from '../../api/types/DubbingProjectListResponse';
import type { DubbingProjectResponse } from './DubbingProjectResponse';

export const DubbingProjectListResponse: core.serialization.Schema<
  DubbingProjectListResponse.Raw,
  ElevenLabs.DubbingProjectListResponse
> = dubbingProjectListResponseResponse;

export declare namespace DubbingProjectListResponse {
  export interface Raw {
    projects: DubbingProjectResponse.Raw[];
    next_cursor?: string | null;
  }
}
