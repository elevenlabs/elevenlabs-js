import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  receiveTranslateStreamMessageRequest,
  receiveTranslateStreamMessageResponse,
} from '../../../../api/resources/v1TranslationRealtime/types/ReceiveTranslateStreamMessage';
import type { TranslateAudio as _TranslateAudio } from '../../../types/TranslateAudio';
import type { TranslateAudioOutputError as _TranslateAudioOutputError } from '../../../types/TranslateAudioOutputError';
import type { TranslateAuthError as _TranslateAuthError } from '../../../types/TranslateAuthError';
import type { TranslateError as _TranslateError } from '../../../types/TranslateError';
import type { TranslateFinalTranscript as _TranslateFinalTranscript } from '../../../types/TranslateFinalTranscript';
import type { TranslateInputError as _TranslateInputError } from '../../../types/TranslateInputError';
import type { TranslatePartialTranscript as _TranslatePartialTranscript } from '../../../types/TranslatePartialTranscript';
import type { TranslatePaymentIssueError as _TranslatePaymentIssueError } from '../../../types/TranslatePaymentIssueError';
import type { TranslateQueueOverflowError as _TranslateQueueOverflowError } from '../../../types/TranslateQueueOverflowError';
import type { TranslateQuotaExceededError as _TranslateQuotaExceededError } from '../../../types/TranslateQuotaExceededError';
import type { TranslateRateLimitedError as _TranslateRateLimitedError } from '../../../types/TranslateRateLimitedError';
import type { TranslateSessionStarted as _TranslateSessionStarted } from '../../../types/TranslateSessionStarted';
import type { TranslateStatus as _TranslateStatus } from '../../../types/TranslateStatus';
import type { TranslateTranscriberError as _TranslateTranscriberError } from '../../../types/TranslateTranscriberError';
import type { TranslateTranslation as _TranslateTranslation } from '../../../types/TranslateTranslation';
import type { TranslateTranslationError as _TranslateTranslationError } from '../../../types/TranslateTranslationError';
import type { TranslateUnacceptedTermsError as _TranslateUnacceptedTermsError } from '../../../types/TranslateUnacceptedTermsError';

export const ReceiveTranslateStreamMessage: core.serialization.Schema<
  ReceiveTranslateStreamMessage.Raw,
  ElevenLabs.translation.ReceiveTranslateStreamMessage
> = receiveTranslateStreamMessageResponse;

export declare namespace ReceiveTranslateStreamMessage {
  export type Raw =
    | ReceiveTranslateStreamMessage.SessionStarted
    | ReceiveTranslateStreamMessage.Status
    | ReceiveTranslateStreamMessage.PartialTranscript
    | ReceiveTranslateStreamMessage.FinalTranscript
    | ReceiveTranslateStreamMessage.Translation
    | ReceiveTranslateStreamMessage.Audio
    | ReceiveTranslateStreamMessage.Error
    | ReceiveTranslateStreamMessage.AuthError
    | ReceiveTranslateStreamMessage.RateLimited
    | ReceiveTranslateStreamMessage.QueueOverflow
    | ReceiveTranslateStreamMessage.InputError
    | ReceiveTranslateStreamMessage.TranscriberError
    | ReceiveTranslateStreamMessage.TranslationError
    | ReceiveTranslateStreamMessage.AudioOutputError
    | ReceiveTranslateStreamMessage.QuotaExceeded
    | ReceiveTranslateStreamMessage.PaymentIssue
    | ReceiveTranslateStreamMessage.UnacceptedTerms;

  export interface SessionStarted extends _TranslateSessionStarted.Raw {
    message_type: 'session_started';
  }
  export interface Status extends _TranslateStatus.Raw {
    message_type: 'status';
  }
  export interface PartialTranscript extends _TranslatePartialTranscript.Raw {
    message_type: 'partial_transcript';
  }
  export interface FinalTranscript extends _TranslateFinalTranscript.Raw {
    message_type: 'final_transcript';
  }
  export interface Translation extends _TranslateTranslation.Raw {
    message_type: 'translation';
  }
  export interface Audio extends _TranslateAudio.Raw {
    message_type: 'audio';
  }
  export interface Error extends _TranslateError.Raw {
    message_type: 'error';
  }
  export interface AuthError extends _TranslateAuthError.Raw {
    message_type: 'auth_error';
  }
  export interface RateLimited extends _TranslateRateLimitedError.Raw {
    message_type: 'rate_limited';
  }
  export interface QueueOverflow extends _TranslateQueueOverflowError.Raw {
    message_type: 'queue_overflow';
  }
  export interface InputError extends _TranslateInputError.Raw {
    message_type: 'input_error';
  }
  export interface TranscriberError extends _TranslateTranscriberError.Raw {
    message_type: 'transcriber_error';
  }
  export interface TranslationError extends _TranslateTranslationError.Raw {
    message_type: 'translation_error';
  }
  export interface AudioOutputError extends _TranslateAudioOutputError.Raw {
    message_type: 'audio_output_error';
  }
  export interface QuotaExceeded extends _TranslateQuotaExceededError.Raw {
    message_type: 'quota_exceeded';
  }
  export interface PaymentIssue extends _TranslatePaymentIssueError.Raw {
    message_type: 'payment_issue';
  }
  export interface UnacceptedTerms extends _TranslateUnacceptedTermsError.Raw {
    message_type: 'unaccepted_terms';
  }
}
