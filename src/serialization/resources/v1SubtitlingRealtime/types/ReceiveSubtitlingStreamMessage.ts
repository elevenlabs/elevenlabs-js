import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  receiveSubtitlingStreamMessageRequest,
  receiveSubtitlingStreamMessageResponse,
} from '../../../../api/resources/v1SubtitlingRealtime/types/ReceiveSubtitlingStreamMessage';
import type { SubtitlingAuthError as _SubtitlingAuthError } from '../../../types/SubtitlingAuthError';
import type { SubtitlingCommittedSubtitle as _SubtitlingCommittedSubtitle } from '../../../types/SubtitlingCommittedSubtitle';
import type { SubtitlingError as _SubtitlingError } from '../../../types/SubtitlingError';
import type { SubtitlingFinalTranscript as _SubtitlingFinalTranscript } from '../../../types/SubtitlingFinalTranscript';
import type { SubtitlingInputError as _SubtitlingInputError } from '../../../types/SubtitlingInputError';
import type { SubtitlingPartialSubtitle as _SubtitlingPartialSubtitle } from '../../../types/SubtitlingPartialSubtitle';
import type { SubtitlingPartialTranscript as _SubtitlingPartialTranscript } from '../../../types/SubtitlingPartialTranscript';
import type { SubtitlingPaymentIssueError as _SubtitlingPaymentIssueError } from '../../../types/SubtitlingPaymentIssueError';
import type { SubtitlingQueueOverflowError as _SubtitlingQueueOverflowError } from '../../../types/SubtitlingQueueOverflowError';
import type { SubtitlingQuotaExceededError as _SubtitlingQuotaExceededError } from '../../../types/SubtitlingQuotaExceededError';
import type { SubtitlingRateLimitedError as _SubtitlingRateLimitedError } from '../../../types/SubtitlingRateLimitedError';
import type { SubtitlingSessionStarted as _SubtitlingSessionStarted } from '../../../types/SubtitlingSessionStarted';
import type { SubtitlingStatus as _SubtitlingStatus } from '../../../types/SubtitlingStatus';
import type { SubtitlingTranscriberError as _SubtitlingTranscriberError } from '../../../types/SubtitlingTranscriberError';
import type { SubtitlingTranslationError as _SubtitlingTranslationError } from '../../../types/SubtitlingTranslationError';
import type { SubtitlingUnacceptedTermsError as _SubtitlingUnacceptedTermsError } from '../../../types/SubtitlingUnacceptedTermsError';

export const ReceiveSubtitlingStreamMessage: core.serialization.Schema<
  ReceiveSubtitlingStreamMessage.Raw,
  ElevenLabs.subtitling.ReceiveSubtitlingStreamMessage
> = receiveSubtitlingStreamMessageResponse;

export declare namespace ReceiveSubtitlingStreamMessage {
  export type Raw =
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

  export interface SessionStarted extends _SubtitlingSessionStarted.Raw {
    message_type: 'session_started';
  }
  export interface Status extends _SubtitlingStatus.Raw {
    message_type: 'status';
  }
  export interface PartialTranscript extends _SubtitlingPartialTranscript.Raw {
    message_type: 'partial_transcript';
  }
  export interface FinalTranscript extends _SubtitlingFinalTranscript.Raw {
    message_type: 'final_transcript';
  }
  export interface PartialSubtitle extends _SubtitlingPartialSubtitle.Raw {
    message_type: 'partial_subtitle';
  }
  export interface CommittedSubtitle extends _SubtitlingCommittedSubtitle.Raw {
    message_type: 'committed_subtitle';
  }
  export interface Error extends _SubtitlingError.Raw {
    message_type: 'error';
  }
  export interface AuthError extends _SubtitlingAuthError.Raw {
    message_type: 'auth_error';
  }
  export interface RateLimited extends _SubtitlingRateLimitedError.Raw {
    message_type: 'rate_limited';
  }
  export interface QueueOverflow extends _SubtitlingQueueOverflowError.Raw {
    message_type: 'queue_overflow';
  }
  export interface InputError extends _SubtitlingInputError.Raw {
    message_type: 'input_error';
  }
  export interface TranscriberError extends _SubtitlingTranscriberError.Raw {
    message_type: 'transcriber_error';
  }
  export interface TranslationError extends _SubtitlingTranslationError.Raw {
    message_type: 'translation_error';
  }
  export interface QuotaExceeded extends _SubtitlingQuotaExceededError.Raw {
    message_type: 'quota_exceeded';
  }
  export interface PaymentIssue extends _SubtitlingPaymentIssueError.Raw {
    message_type: 'payment_issue';
  }
  export interface UnacceptedTerms extends _SubtitlingUnacceptedTermsError.Raw {
    message_type: 'unaccepted_terms';
  }
}
