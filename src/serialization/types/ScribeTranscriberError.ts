import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  scribeTranscriberErrorRequest,
  scribeTranscriberErrorResponse,
} from '../../api/types/ScribeTranscriberError';
import type { ScribeTranscriberErrorMessageType } from './ScribeTranscriberErrorMessageType';

export const ScribeTranscriberError: core.serialization.Schema<
  ScribeTranscriberError.Raw,
  ElevenLabs.ScribeTranscriberError
> = scribeTranscriberErrorResponse;

export declare namespace ScribeTranscriberError {
  export interface Raw {
    message_type: ScribeTranscriberErrorMessageType.Raw;
    error: string;
    channel_index?: number | null;
  }
}
