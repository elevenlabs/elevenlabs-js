import * as core from '../../../../core';
import {
  TranslateSessionStarted as _TranslateSessionStarted,
  translateSessionStarted,
} from '../../../types/TranslateSessionStarted';
import {
  TranslateStatus as _TranslateStatus,
  translateStatus,
} from '../../../types/TranslateStatus';
import {
  TranslatePartialTranscript as _TranslatePartialTranscript,
  translatePartialTranscript,
} from '../../../types/TranslatePartialTranscript';
import {
  TranslateFinalTranscript as _TranslateFinalTranscript,
  translateFinalTranscript,
} from '../../../types/TranslateFinalTranscript';
import {
  TranslateTranslation as _TranslateTranslation,
  translateTranslation,
} from '../../../types/TranslateTranslation';
import { TranslateAudio as _TranslateAudio, translateAudio } from '../../../types/TranslateAudio';
import { TranslateError as _TranslateError, translateError } from '../../../types/TranslateError';
import {
  TranslateAuthError as _TranslateAuthError,
  translateAuthError,
} from '../../../types/TranslateAuthError';
import {
  TranslateRateLimitedError as _TranslateRateLimitedError,
  translateRateLimitedError,
} from '../../../types/TranslateRateLimitedError';
import {
  TranslateQueueOverflowError as _TranslateQueueOverflowError,
  translateQueueOverflowError,
} from '../../../types/TranslateQueueOverflowError';
import {
  TranslateInputError as _TranslateInputError,
  translateInputError,
} from '../../../types/TranslateInputError';
import {
  TranslateTranscriberError as _TranslateTranscriberError,
  translateTranscriberError,
} from '../../../types/TranslateTranscriberError';
import {
  TranslateTranslationError as _TranslateTranslationError,
  translateTranslationError,
} from '../../../types/TranslateTranslationError';
import {
  TranslateAudioOutputError as _TranslateAudioOutputError,
  translateAudioOutputError,
} from '../../../types/TranslateAudioOutputError';
import {
  TranslateQuotaExceededError as _TranslateQuotaExceededError,
  translateQuotaExceededError,
} from '../../../types/TranslateQuotaExceededError';
import {
  TranslatePaymentIssueError as _TranslatePaymentIssueError,
  translatePaymentIssueError,
} from '../../../types/TranslatePaymentIssueError';
import {
  TranslateUnacceptedTermsError as _TranslateUnacceptedTermsError,
  translateUnacceptedTermsError,
} from '../../../types/TranslateUnacceptedTermsError';

export type ReceiveTranslateStreamMessage =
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

export namespace ReceiveTranslateStreamMessage {
  export interface SessionStarted extends _TranslateSessionStarted {
    messageType: 'session_started';
  }
  export interface Status extends _TranslateStatus {
    messageType: 'status';
  }
  export interface PartialTranscript extends _TranslatePartialTranscript {
    messageType: 'partial_transcript';
  }
  export interface FinalTranscript extends _TranslateFinalTranscript {
    messageType: 'final_transcript';
  }
  export interface Translation extends _TranslateTranslation {
    messageType: 'translation';
  }
  export interface Audio extends _TranslateAudio {
    messageType: 'audio';
  }
  export interface Error extends _TranslateError {
    messageType: 'error';
  }
  export interface AuthError extends _TranslateAuthError {
    messageType: 'auth_error';
  }
  export interface RateLimited extends _TranslateRateLimitedError {
    messageType: 'rate_limited';
  }
  export interface QueueOverflow extends _TranslateQueueOverflowError {
    messageType: 'queue_overflow';
  }
  export interface InputError extends _TranslateInputError {
    messageType: 'input_error';
  }
  export interface TranscriberError extends _TranslateTranscriberError {
    messageType: 'transcriber_error';
  }
  export interface TranslationError extends _TranslateTranslationError {
    messageType: 'translation_error';
  }
  export interface AudioOutputError extends _TranslateAudioOutputError {
    messageType: 'audio_output_error';
  }
  export interface QuotaExceeded extends _TranslateQuotaExceededError {
    messageType: 'quota_exceeded';
  }
  export interface PaymentIssue extends _TranslatePaymentIssueError {
    messageType: 'payment_issue';
  }
  export interface UnacceptedTerms extends _TranslateUnacceptedTermsError {
    messageType: 'unaccepted_terms';
  }
}

export const receiveTranslateStreamMessage: core.serialization.Schema<
  any,
  ReceiveTranslateStreamMessage
> = core.serialization.union(core.serialization.discriminant('messageType', 'message_type'), {
  session_started: core.serialization.lazyObject(
    () => translateSessionStarted as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  status: core.serialization.lazyObject(
    () => translateStatus as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  partial_transcript: core.serialization.lazyObject(
    () => translatePartialTranscript as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  final_transcript: core.serialization.lazyObject(
    () => translateFinalTranscript as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  translation: core.serialization.lazyObject(
    () => translateTranslation as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  audio: core.serialization.lazyObject(
    () => translateAudio as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  error: core.serialization.lazyObject(
    () => translateError as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  auth_error: core.serialization.lazyObject(
    () => translateAuthError as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  rate_limited: core.serialization.lazyObject(
    () => translateRateLimitedError as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  queue_overflow: core.serialization.lazyObject(
    () => translateQueueOverflowError as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  input_error: core.serialization.lazyObject(
    () => translateInputError as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  transcriber_error: core.serialization.lazyObject(
    () => translateTranscriberError as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  translation_error: core.serialization.lazyObject(
    () => translateTranslationError as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  audio_output_error: core.serialization.lazyObject(
    () => translateAudioOutputError as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  quota_exceeded: core.serialization.lazyObject(
    () => translateQuotaExceededError as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  payment_issue: core.serialization.lazyObject(
    () => translatePaymentIssueError as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  unaccepted_terms: core.serialization.lazyObject(
    () => translateUnacceptedTermsError as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const receiveTranslateStreamMessageResponse = receiveTranslateStreamMessage;
export const receiveTranslateStreamMessageRequest = receiveTranslateStreamMessage;
