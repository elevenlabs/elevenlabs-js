import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  doDubbingResponseRequest,
  doDubbingResponseResponse,
} from '../../api/types/DoDubbingResponse';

export const DoDubbingResponse: core.serialization.Schema<
  DoDubbingResponse.Raw,
  ElevenLabs.DoDubbingResponse
> = doDubbingResponseResponse;

export declare namespace DoDubbingResponse {
  export interface Raw {
    dubbing_id: string;
    expected_duration_sec: number;
  }
}
