import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { scribeErrorRequest, scribeErrorResponse } from '../../api/types/ScribeError';
import type { ScribeErrorMessageType } from './ScribeErrorMessageType';

export const ScribeError: core.serialization.Schema<ScribeError.Raw, ElevenLabs.ScribeError> =
  scribeErrorResponse;

export declare namespace ScribeError {
  export interface Raw {
    message_type: ScribeErrorMessageType.Raw;
    error: string;
    channel_index?: number | null;
  }
}
