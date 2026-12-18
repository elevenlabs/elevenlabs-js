import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  scribeInputErrorRequest,
  scribeInputErrorResponse,
} from '../../api/types/ScribeInputError';
import type { ScribeInputErrorMessageType } from './ScribeInputErrorMessageType';

export const ScribeInputError: core.serialization.Schema<
  ScribeInputError.Raw,
  ElevenLabs.ScribeInputError
> = scribeInputErrorResponse;

export declare namespace ScribeInputError {
  export interface Raw {
    message_type: ScribeInputErrorMessageType.Raw;
    error: string;
    channel_index?: number | null;
  }
}
