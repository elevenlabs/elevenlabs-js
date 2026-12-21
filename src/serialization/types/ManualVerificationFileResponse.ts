import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  manualVerificationFileResponseRequest,
  manualVerificationFileResponseResponse,
} from '../../api/types/ManualVerificationFileResponse';

export const ManualVerificationFileResponse: core.serialization.Schema<
  ManualVerificationFileResponse.Raw,
  ElevenLabs.ManualVerificationFileResponse
> = manualVerificationFileResponseResponse;

export declare namespace ManualVerificationFileResponse {
  export interface Raw {
    file_id: string;
    file_name: string;
    mime_type: string;
    size_bytes: number;
    upload_date_unix: number;
  }
}
