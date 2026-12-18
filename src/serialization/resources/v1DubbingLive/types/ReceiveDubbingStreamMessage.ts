import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  receiveDubbingStreamMessageRequest,
  receiveDubbingStreamMessageResponse,
} from '../../../../api/resources/v1DubbingLive/types/ReceiveDubbingStreamMessage';
import type { DubbingAudio as _DubbingAudio } from '../../../types/DubbingAudio';
import type { DubbingAudioOutputError as _DubbingAudioOutputError } from '../../../types/DubbingAudioOutputError';
import type { DubbingAuthError as _DubbingAuthError } from '../../../types/DubbingAuthError';
import type { DubbingCommittedTranscript as _DubbingCommittedTranscript } from '../../../types/DubbingCommittedTranscript';
import type { DubbingErrorPayload as _DubbingErrorPayload } from '../../../types/DubbingErrorPayload';
import type { DubbingInputError as _DubbingInputError } from '../../../types/DubbingInputError';
import type { DubbingInvalidRequestError as _DubbingInvalidRequestError } from '../../../types/DubbingInvalidRequestError';
import type { DubbingPartialTranscript as _DubbingPartialTranscript } from '../../../types/DubbingPartialTranscript';
import type { DubbingQueueOverflowError as _DubbingQueueOverflowError } from '../../../types/DubbingQueueOverflowError';
import type { DubbingRateLimitedError as _DubbingRateLimitedError } from '../../../types/DubbingRateLimitedError';
import type { DubbingSessionStarted as _DubbingSessionStarted } from '../../../types/DubbingSessionStarted';
import type { DubbingStatus as _DubbingStatus } from '../../../types/DubbingStatus';
import type { DubbingTranscriberError as _DubbingTranscriberError } from '../../../types/DubbingTranscriberError';
import type { DubbingTranslation as _DubbingTranslation } from '../../../types/DubbingTranslation';
import type { DubbingTranslationError as _DubbingTranslationError } from '../../../types/DubbingTranslationError';

export const ReceiveDubbingStreamMessage: core.serialization.Schema<
  ReceiveDubbingStreamMessage.Raw,
  ElevenLabs.dubbing.ReceiveDubbingStreamMessage
> = receiveDubbingStreamMessageResponse;

export declare namespace ReceiveDubbingStreamMessage {
  export type Raw =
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

  export interface SessionStarted extends _DubbingSessionStarted.Raw {
    message_type: 'session_started';
  }
  export interface Status extends _DubbingStatus.Raw {
    message_type: 'status';
  }
  export interface PartialTranscript extends _DubbingPartialTranscript.Raw {
    message_type: 'partial_transcript';
  }
  export interface CommittedTranscript extends _DubbingCommittedTranscript.Raw {
    message_type: 'committed_transcript';
  }
  export interface Translation extends _DubbingTranslation.Raw {
    message_type: 'translation';
  }
  export interface Audio extends _DubbingAudio.Raw {
    message_type: 'audio';
  }
  export interface Error extends _DubbingErrorPayload.Raw {
    message_type: 'error';
  }
  export interface AuthError extends _DubbingAuthError.Raw {
    message_type: 'auth_error';
  }
  export interface RateLimited extends _DubbingRateLimitedError.Raw {
    message_type: 'rate_limited';
  }
  export interface QueueOverflow extends _DubbingQueueOverflowError.Raw {
    message_type: 'queue_overflow';
  }
  export interface InvalidRequest extends _DubbingInvalidRequestError.Raw {
    message_type: 'invalid_request';
  }
  export interface InputError extends _DubbingInputError.Raw {
    message_type: 'input_error';
  }
  export interface TranscriberError extends _DubbingTranscriberError.Raw {
    message_type: 'transcriber_error';
  }
  export interface TranslationError extends _DubbingTranslationError.Raw {
    message_type: 'translation_error';
  }
  export interface AudioOutputError extends _DubbingAudioOutputError.Raw {
    message_type: 'audio_output_error';
  }
}
