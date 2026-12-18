import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  manualVerificationResponseRequest,
  manualVerificationResponseResponse,
} from '../../api/types/ManualVerificationResponse';
import type { ManualVerificationFileResponse } from './ManualVerificationFileResponse';

export const ManualVerificationResponse: core.serialization.Schema<
  ManualVerificationResponse.Raw,
  ElevenLabs.ManualVerificationResponse
> = manualVerificationResponseResponse;

export declare namespace ManualVerificationResponse {
  export interface Raw {
    extra_text: string;
    request_time_unix: number;
    files: ManualVerificationFileResponse.Raw[];
  }
}
