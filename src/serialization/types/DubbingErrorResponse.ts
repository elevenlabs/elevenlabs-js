import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingErrorResponseRequest,
  dubbingErrorResponseResponse,
} from '../../api/types/DubbingErrorResponse';

export const DubbingErrorResponse: core.serialization.Schema<
  DubbingErrorResponse.Raw,
  ElevenLabs.DubbingErrorResponse
> = dubbingErrorResponseResponse;

export declare namespace DubbingErrorResponse {
  export interface Raw {
    code: string;
    message: string;
    retryable: boolean;
  }
}
