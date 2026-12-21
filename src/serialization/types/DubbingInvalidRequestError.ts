import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  dubbingInvalidRequestErrorRequest,
  dubbingInvalidRequestErrorResponse,
} from '../../api/types/DubbingInvalidRequestError';
import type { DubbingInvalidRequestErrorMessageType } from './DubbingInvalidRequestErrorMessageType';

export const DubbingInvalidRequestError: core.serialization.Schema<
  DubbingInvalidRequestError.Raw,
  ElevenLabs.DubbingInvalidRequestError
> = dubbingInvalidRequestErrorResponse as unknown as core.serialization.Schema<
  DubbingInvalidRequestError.Raw,
  ElevenLabs.DubbingInvalidRequestError
>;

export declare namespace DubbingInvalidRequestError {
  export interface Raw {
    message_type: DubbingInvalidRequestErrorMessageType.Raw;
    error: string;
  }
}
