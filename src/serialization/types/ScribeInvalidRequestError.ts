import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  scribeInvalidRequestErrorRequest,
  scribeInvalidRequestErrorResponse,
} from '../../api/types/ScribeInvalidRequestError';
import type { ScribeInvalidRequestErrorMessageType } from './ScribeInvalidRequestErrorMessageType';

export const ScribeInvalidRequestError: core.serialization.Schema<
  ScribeInvalidRequestError.Raw,
  ElevenLabs.ScribeInvalidRequestError
> = scribeInvalidRequestErrorResponse;

export declare namespace ScribeInvalidRequestError {
  export interface Raw {
    message_type: ScribeInvalidRequestErrorMessageType.Raw;
    error: string;
    channel_index?: number | null;
  }
}
