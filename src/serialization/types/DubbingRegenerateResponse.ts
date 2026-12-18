import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingRegenerateResponseRequest,
  dubbingRegenerateResponseResponse,
} from '../../api/types/DubbingRegenerateResponse';

export const DubbingRegenerateResponse: core.serialization.Schema<
  DubbingRegenerateResponse.Raw,
  ElevenLabs.DubbingRegenerateResponse
> = dubbingRegenerateResponseResponse;

export declare namespace DubbingRegenerateResponse {
  export interface Raw {
    regenerated_segment_ids: string[];
    regenerated_seconds: number;
    charged_seconds: number;
    free_regeneration_seconds_remaining: number;
  }
}
