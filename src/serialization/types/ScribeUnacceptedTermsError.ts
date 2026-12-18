import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  scribeUnacceptedTermsErrorRequest,
  scribeUnacceptedTermsErrorResponse,
} from '../../api/types/ScribeUnacceptedTermsError';
import type { ScribeUnacceptedTermsErrorMessageType } from './ScribeUnacceptedTermsErrorMessageType';

export const ScribeUnacceptedTermsError: core.serialization.Schema<
  ScribeUnacceptedTermsError.Raw,
  ElevenLabs.ScribeUnacceptedTermsError
> = scribeUnacceptedTermsErrorResponse;

export declare namespace ScribeUnacceptedTermsError {
  export interface Raw {
    message_type: ScribeUnacceptedTermsErrorMessageType.Raw;
    error: string;
    channel_index?: number | null;
  }
}
