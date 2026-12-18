import * as core from '../../../../core';
import {
  SubtitlingSessionStarted as _SubtitlingSessionStarted,
  subtitlingSessionStarted,
} from '../../../types/SubtitlingSessionStarted';
import {
  SubtitlingStatus as _SubtitlingStatus,
  subtitlingStatus,
} from '../../../types/SubtitlingStatus';
import {
  SubtitlingPartialTranscript as _SubtitlingPartialTranscript,
  subtitlingPartialTranscript,
} from '../../../types/SubtitlingPartialTranscript';
import {
  SubtitlingFinalTranscript as _SubtitlingFinalTranscript,
  subtitlingFinalTranscript,
} from '../../../types/SubtitlingFinalTranscript';
import {
  SubtitlingPartialSubtitle as _SubtitlingPartialSubtitle,
  subtitlingPartialSubtitle,
} from '../../../types/SubtitlingPartialSubtitle';
import {
  SubtitlingCommittedSubtitle as _SubtitlingCommittedSubtitle,
  subtitlingCommittedSubtitle,
} from '../../../types/SubtitlingCommittedSubtitle';
import {
  SubtitlingError as _SubtitlingError,
  subtitlingError,
} from '../../../types/SubtitlingError';
import {
  SubtitlingAuthError as _SubtitlingAuthError,
  subtitlingAuthError,
} from '../../../types/SubtitlingAuthError';
import {
  SubtitlingRateLimitedError as _SubtitlingRateLimitedError,
  subtitlingRateLimitedError,
} from '../../../types/SubtitlingRateLimitedError';
import {
  SubtitlingQueueOverflowError as _SubtitlingQueueOverflowError,
  subtitlingQueueOverflowError,
} from '../../../types/SubtitlingQueueOverflowError';
import {
  SubtitlingInputError as _SubtitlingInputError,
  subtitlingInputError,
} from '../../../types/SubtitlingInputError';
import {
  SubtitlingTranscriberError as _SubtitlingTranscriberError,
  subtitlingTranscriberError,
} from '../../../types/SubtitlingTranscriberError';
import {
  SubtitlingTranslationError as _SubtitlingTranslationError,
  subtitlingTranslationError,
} from '../../../types/SubtitlingTranslationError';
import {
  SubtitlingQuotaExceededError as _SubtitlingQuotaExceededError,
  subtitlingQuotaExceededError,
} from '../../../types/SubtitlingQuotaExceededError';
import {
  SubtitlingPaymentIssueError as _SubtitlingPaymentIssueError,
  subtitlingPaymentIssueError,
} from '../../../types/SubtitlingPaymentIssueError';
import {
  SubtitlingUnacceptedTermsError as _SubtitlingUnacceptedTermsError,
  subtitlingUnacceptedTermsError,
} from '../../../types/SubtitlingUnacceptedTermsError';

export type ReceiveSubtitlingStreamMessage =
  | ReceiveSubtitlingStreamMessage.SessionStarted
  | ReceiveSubtitlingStreamMessage.Status
  | ReceiveSubtitlingStreamMessage.PartialTranscript
  | ReceiveSubtitlingStreamMessage.FinalTranscript
  | ReceiveSubtitlingStreamMessage.PartialSubtitle
  | ReceiveSubtitlingStreamMessage.CommittedSubtitle
  | ReceiveSubtitlingStreamMessage.Error
  | ReceiveSubtitlingStreamMessage.AuthError
  | ReceiveSubtitlingStreamMessage.RateLimited
  | ReceiveSubtitlingStreamMessage.QueueOverflow
  | ReceiveSubtitlingStreamMessage.InputError
  | ReceiveSubtitlingStreamMessage.TranscriberError
  | ReceiveSubtitlingStreamMessage.TranslationError
  | ReceiveSubtitlingStreamMessage.QuotaExceeded
  | ReceiveSubtitlingStreamMessage.PaymentIssue
  | ReceiveSubtitlingStreamMessage.UnacceptedTerms;

export namespace ReceiveSubtitlingStreamMessage {
  export interface SessionStarted extends _SubtitlingSessionStarted {
    messageType: 'session_started';
  }
  export interface Status extends _SubtitlingStatus {
    messageType: 'status';
  }
  export interface PartialTranscript extends _SubtitlingPartialTranscript {
    messageType: 'partial_transcript';
  }
  export interface FinalTranscript extends _SubtitlingFinalTranscript {
    messageType: 'final_transcript';
  }
  export interface PartialSubtitle extends _SubtitlingPartialSubtitle {
    messageType: 'partial_subtitle';
  }
  export interface CommittedSubtitle extends _SubtitlingCommittedSubtitle {
    messageType: 'committed_subtitle';
  }
  export interface Error extends _SubtitlingError {
    messageType: 'error';
  }
  export interface AuthError extends _SubtitlingAuthError {
    messageType: 'auth_error';
  }
  export interface RateLimited extends _SubtitlingRateLimitedError {
    messageType: 'rate_limited';
  }
  export interface QueueOverflow extends _SubtitlingQueueOverflowError {
    messageType: 'queue_overflow';
  }
  export interface InputError extends _SubtitlingInputError {
    messageType: 'input_error';
  }
  export interface TranscriberError extends _SubtitlingTranscriberError {
    messageType: 'transcriber_error';
  }
  export interface TranslationError extends _SubtitlingTranslationError {
    messageType: 'translation_error';
  }
  export interface QuotaExceeded extends _SubtitlingQuotaExceededError {
    messageType: 'quota_exceeded';
  }
  export interface PaymentIssue extends _SubtitlingPaymentIssueError {
    messageType: 'payment_issue';
  }
  export interface UnacceptedTerms extends _SubtitlingUnacceptedTermsError {
    messageType: 'unaccepted_terms';
  }
}

export const receiveSubtitlingStreamMessage: core.serialization.Schema<
  any,
  ReceiveSubtitlingStreamMessage
> = core.serialization.union(core.serialization.discriminant('messageType', 'message_type'), {
  session_started: core.serialization.lazyObject(
    () => subtitlingSessionStarted as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  status: core.serialization.lazyObject(
    () => subtitlingStatus as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  partial_transcript: core.serialization.lazyObject(
    () => subtitlingPartialTranscript as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  final_transcript: core.serialization.lazyObject(
    () => subtitlingFinalTranscript as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  partial_subtitle: core.serialization.lazyObject(
    () => subtitlingPartialSubtitle as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  committed_subtitle: core.serialization.lazyObject(
    () => subtitlingCommittedSubtitle as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  error: core.serialization.lazyObject(
    () => subtitlingError as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  auth_error: core.serialization.lazyObject(
    () => subtitlingAuthError as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  rate_limited: core.serialization.lazyObject(
    () => subtitlingRateLimitedError as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  queue_overflow: core.serialization.lazyObject(
    () => subtitlingQueueOverflowError as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  input_error: core.serialization.lazyObject(
    () => subtitlingInputError as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  transcriber_error: core.serialization.lazyObject(
    () => subtitlingTranscriberError as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  translation_error: core.serialization.lazyObject(
    () => subtitlingTranslationError as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  quota_exceeded: core.serialization.lazyObject(
    () => subtitlingQuotaExceededError as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  payment_issue: core.serialization.lazyObject(
    () => subtitlingPaymentIssueError as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  unaccepted_terms: core.serialization.lazyObject(
    () => subtitlingUnacceptedTermsError as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const receiveSubtitlingStreamMessageResponse = receiveSubtitlingStreamMessage;
export const receiveSubtitlingStreamMessageRequest = receiveSubtitlingStreamMessage;
