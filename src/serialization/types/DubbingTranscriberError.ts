import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingTranscriberErrorRequest,
  dubbingTranscriberErrorResponse,
} from '../../api/types/DubbingTranscriberError';
import type { DubbingTranscriberErrorMessageType } from './DubbingTranscriberErrorMessageType';

export const DubbingTranscriberError: core.serialization.Schema<
  DubbingTranscriberError.Raw,
  ElevenLabs.DubbingTranscriberError
> = dubbingTranscriberErrorResponse as unknown as core.serialization.Schema<
  DubbingTranscriberError.Raw,
  ElevenLabs.DubbingTranscriberError
>;

export declare namespace DubbingTranscriberError {
  export interface Raw {
    message_type: DubbingTranscriberErrorMessageType.Raw;
    error: string;
  }
}
