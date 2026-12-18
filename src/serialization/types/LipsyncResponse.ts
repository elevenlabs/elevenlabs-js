import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { lipsyncResponseRequest, lipsyncResponseResponse } from '../../api/types/LipsyncResponse';
import type { DubbingErrorResponse } from './DubbingErrorResponse';
import type { LipsyncOutputs } from './LipsyncOutputs';
import type { LipsyncResponseStatus } from './LipsyncResponseStatus';

export const LipsyncResponse: core.serialization.Schema<
  LipsyncResponse.Raw,
  ElevenLabs.LipsyncResponse
> = lipsyncResponseResponse;

export declare namespace LipsyncResponse {
  export interface Raw {
    lipsync_id: string;
    status: LipsyncResponseStatus.Raw;
    model_id: string;
    reference?: string | null;
    duration_s?: number | null;
    outputs?: LipsyncOutputs.Raw | null;
    error?: DubbingErrorResponse.Raw | null;
    created_at: string;
    completed_at?: string | null;
    expires_at?: string | null;
  }
}
