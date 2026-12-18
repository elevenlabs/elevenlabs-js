import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingInputErrorRequest,
  dubbingInputErrorResponse,
} from '../../api/types/DubbingInputError';
import type { DubbingInputErrorMessageType } from './DubbingInputErrorMessageType';

export const DubbingInputError: core.serialization.Schema<
  DubbingInputError.Raw,
  ElevenLabs.DubbingInputError
> = dubbingInputErrorResponse as unknown as core.serialization.Schema<
  DubbingInputError.Raw,
  ElevenLabs.DubbingInputError
>;

export declare namespace DubbingInputError {
  export interface Raw {
    message_type: DubbingInputErrorMessageType.Raw;
    error: string;
  }
}
