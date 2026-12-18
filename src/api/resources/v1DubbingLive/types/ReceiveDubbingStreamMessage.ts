import * as core from '../../../../core';
import {
  DubbingSessionStarted as _DubbingSessionStarted,
  dubbingSessionStarted,
} from '../../../types/DubbingSessionStarted';
import { DubbingStatus as _DubbingStatus, dubbingStatus } from '../../../types/DubbingStatus';
import {
  DubbingPartialTranscript as _DubbingPartialTranscript,
  dubbingPartialTranscript,
} from '../../../types/DubbingPartialTranscript';
import {
  DubbingCommittedTranscript as _DubbingCommittedTranscript,
  dubbingCommittedTranscript,
} from '../../../types/DubbingCommittedTranscript';
import {
  DubbingTranslation as _DubbingTranslation,
  dubbingTranslation,
} from '../../../types/DubbingTranslation';
import { DubbingAudio as _DubbingAudio, dubbingAudio } from '../../../types/DubbingAudio';
import {
  DubbingErrorPayload as _DubbingErrorPayload,
  dubbingErrorPayload,
} from '../../../types/DubbingErrorPayload';
import {
  DubbingAuthError as _DubbingAuthError,
  dubbingAuthError,
} from '../../../types/DubbingAuthError';
import {
  DubbingRateLimitedError as _DubbingRateLimitedError,
  dubbingRateLimitedError,
} from '../../../types/DubbingRateLimitedError';
import {
  DubbingQueueOverflowError as _DubbingQueueOverflowError,
  dubbingQueueOverflowError,
} from '../../../types/DubbingQueueOverflowError';
import {
  DubbingInvalidRequestError as _DubbingInvalidRequestError,
  dubbingInvalidRequestError,
} from '../../../types/DubbingInvalidRequestError';
import {
  DubbingInputError as _DubbingInputError,
  dubbingInputError,
} from '../../../types/DubbingInputError';
import {
  DubbingTranscriberError as _DubbingTranscriberError,
  dubbingTranscriberError,
} from '../../../types/DubbingTranscriberError';
import {
  DubbingTranslationError as _DubbingTranslationError,
  dubbingTranslationError,
} from '../../../types/DubbingTranslationError';
import {
  DubbingAudioOutputError as _DubbingAudioOutputError,
  dubbingAudioOutputError,
} from '../../../types/DubbingAudioOutputError';

export type ReceiveDubbingStreamMessage =
  | ReceiveDubbingStreamMessage.SessionStarted
  | ReceiveDubbingStreamMessage.Status
  | ReceiveDubbingStreamMessage.PartialTranscript
  | ReceiveDubbingStreamMessage.CommittedTranscript
  | ReceiveDubbingStreamMessage.Translation
  | ReceiveDubbingStreamMessage.Audio
  | ReceiveDubbingStreamMessage.Error
  | ReceiveDubbingStreamMessage.AuthError
  | ReceiveDubbingStreamMessage.RateLimited
  | ReceiveDubbingStreamMessage.QueueOverflow
  | ReceiveDubbingStreamMessage.InvalidRequest
  | ReceiveDubbingStreamMessage.InputError
  | ReceiveDubbingStreamMessage.TranscriberError
  | ReceiveDubbingStreamMessage.TranslationError
  | ReceiveDubbingStreamMessage.AudioOutputError;

export namespace ReceiveDubbingStreamMessage {
  export interface SessionStarted extends _DubbingSessionStarted {
    messageType: 'session_started';
  }
  export interface Status extends _DubbingStatus {
    messageType: 'status';
  }
  export interface PartialTranscript extends _DubbingPartialTranscript {
    messageType: 'partial_transcript';
  }
  export interface CommittedTranscript extends _DubbingCommittedTranscript {
    messageType: 'committed_transcript';
  }
  export interface Translation extends _DubbingTranslation {
    messageType: 'translation';
  }
  export interface Audio extends _DubbingAudio {
    messageType: 'audio';
  }
  export interface Error extends _DubbingErrorPayload {
    messageType: 'error';
  }
  export interface AuthError extends _DubbingAuthError {
    messageType: 'auth_error';
  }
  export interface RateLimited extends _DubbingRateLimitedError {
    messageType: 'rate_limited';
  }
  export interface QueueOverflow extends _DubbingQueueOverflowError {
    messageType: 'queue_overflow';
  }
  export interface InvalidRequest extends _DubbingInvalidRequestError {
    messageType: 'invalid_request';
  }
  export interface InputError extends _DubbingInputError {
    messageType: 'input_error';
  }
  export interface TranscriberError extends _DubbingTranscriberError {
    messageType: 'transcriber_error';
  }
  export interface TranslationError extends _DubbingTranslationError {
    messageType: 'translation_error';
  }
  export interface AudioOutputError extends _DubbingAudioOutputError {
    messageType: 'audio_output_error';
  }
}

export const receiveDubbingStreamMessage: core.serialization.Schema<
  any,
  ReceiveDubbingStreamMessage
> = core.serialization.union(core.serialization.discriminant('messageType', 'message_type'), {
  session_started: core.serialization.lazyObject(
    () => dubbingSessionStarted as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  status: core.serialization.lazyObject(
    () => dubbingStatus as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  partial_transcript: core.serialization.lazyObject(
    () => dubbingPartialTranscript as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  committed_transcript: core.serialization.lazyObject(
    () => dubbingCommittedTranscript as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  translation: core.serialization.lazyObject(
    () => dubbingTranslation as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  audio: core.serialization.lazyObject(
    () => dubbingAudio as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  error: core.serialization.lazyObject(
    () => dubbingErrorPayload as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  auth_error: core.serialization.lazyObject(
    () => dubbingAuthError as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  rate_limited: core.serialization.lazyObject(
    () => dubbingRateLimitedError as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  queue_overflow: core.serialization.lazyObject(
    () => dubbingQueueOverflowError as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  invalid_request: core.serialization.lazyObject(
    () => dubbingInvalidRequestError as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  input_error: core.serialization.lazyObject(
    () => dubbingInputError as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  transcriber_error: core.serialization.lazyObject(
    () => dubbingTranscriberError as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  translation_error: core.serialization.lazyObject(
    () => dubbingTranslationError as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  audio_output_error: core.serialization.lazyObject(
    () => dubbingAudioOutputError as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const receiveDubbingStreamMessageResponse = receiveDubbingStreamMessage;
export const receiveDubbingStreamMessageRequest = receiveDubbingStreamMessage;
