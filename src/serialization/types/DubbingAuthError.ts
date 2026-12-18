import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingAuthErrorRequest,
  dubbingAuthErrorResponse,
} from '../../api/types/DubbingAuthError';
import type { DubbingAuthErrorMessageType } from './DubbingAuthErrorMessageType';

export const DubbingAuthError: core.serialization.Schema<
  DubbingAuthError.Raw,
  ElevenLabs.DubbingAuthError
> = dubbingAuthErrorResponse as unknown as core.serialization.Schema<
  DubbingAuthError.Raw,
  ElevenLabs.DubbingAuthError
>;

export declare namespace DubbingAuthError {
  export interface Raw {
    message_type: DubbingAuthErrorMessageType.Raw;
    error: string;
  }
}
