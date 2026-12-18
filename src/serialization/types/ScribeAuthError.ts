import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { scribeAuthErrorRequest, scribeAuthErrorResponse } from '../../api/types/ScribeAuthError';
import type { ScribeAuthErrorMessageType } from './ScribeAuthErrorMessageType';

export const ScribeAuthError: core.serialization.Schema<
  ScribeAuthError.Raw,
  ElevenLabs.ScribeAuthError
> = scribeAuthErrorResponse;

export declare namespace ScribeAuthError {
  export interface Raw {
    message_type: ScribeAuthErrorMessageType.Raw;
    error: string;
    channel_index?: number | null;
  }
}
