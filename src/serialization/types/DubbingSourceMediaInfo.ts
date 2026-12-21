import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingSourceMediaInfoRequest,
  dubbingSourceMediaInfoResponse,
} from '../../api/types/DubbingSourceMediaInfo';

export const DubbingSourceMediaInfo: core.serialization.Schema<
  DubbingSourceMediaInfo.Raw,
  ElevenLabs.DubbingSourceMediaInfo
> = dubbingSourceMediaInfoResponse;

export declare namespace DubbingSourceMediaInfo {
  export interface Raw {
    filename?: string | null;
    duration_s?: number | null;
    has_video?: boolean | null;
    mime_type?: string | null;
  }
}
