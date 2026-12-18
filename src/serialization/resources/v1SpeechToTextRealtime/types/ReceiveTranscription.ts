import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  receiveTranscriptionRequest,
  receiveTranscriptionResponse,
} from '../../../../api/resources/v1SpeechToTextRealtime/types/ReceiveTranscription';
import type { CommittedTranscript } from '../../../types/CommittedTranscript';
import type { CommittedTranscriptEntities } from '../../../types/CommittedTranscriptEntities';
import type { CommittedTranscriptWithTimestamps } from '../../../types/CommittedTranscriptWithTimestamps';
import type { DiarizedTranscript } from '../../../types/DiarizedTranscript';
import type { EagerEndOfTurn } from '../../../types/EagerEndOfTurn';
import type { EditedTranscript } from '../../../types/EditedTranscript';
import type { KeytermsUpdateRejected } from '../../../types/KeytermsUpdateRejected';
import type { KeytermsUpdated } from '../../../types/KeytermsUpdated';
import type { PartialTranscript } from '../../../types/PartialTranscript';
import type { RedactedTranscript } from '../../../types/RedactedTranscript';
import type { ScribeAuthError } from '../../../types/ScribeAuthError';
import type { ScribeChunkSizeExceededError } from '../../../types/ScribeChunkSizeExceededError';
import type { ScribeError } from '../../../types/ScribeError';
import type { ScribeInputError } from '../../../types/ScribeInputError';
import type { ScribeInsufficientAudioActivityError } from '../../../types/ScribeInsufficientAudioActivityError';
import type { ScribeInvalidRequestError } from '../../../types/ScribeInvalidRequestError';
import type { ScribeQueueOverflowError } from '../../../types/ScribeQueueOverflowError';
import type { ScribeQuotaExceededError } from '../../../types/ScribeQuotaExceededError';
import type { ScribeRateLimitedError } from '../../../types/ScribeRateLimitedError';
import type { ScribeResourceExhaustedError } from '../../../types/ScribeResourceExhaustedError';
import type { ScribeSessionTimeLimitExceededError } from '../../../types/ScribeSessionTimeLimitExceededError';
import type { ScribeThrottledError } from '../../../types/ScribeThrottledError';
import type { ScribeTranscriberError } from '../../../types/ScribeTranscriberError';
import type { ScribeUnacceptedTermsError } from '../../../types/ScribeUnacceptedTermsError';
import type { ScribeWarning } from '../../../types/ScribeWarning';
import type { SessionStarted } from '../../../types/SessionStarted';
import type { SpeakerNames } from '../../../types/SpeakerNames';
import type { SpeakersMerged } from '../../../types/SpeakersMerged';
import type { TurnResumed } from '../../../types/TurnResumed';

export const ReceiveTranscription: core.serialization.Schema<
  ReceiveTranscription.Raw,
  ElevenLabs.speechToText.ReceiveTranscription
> = receiveTranscriptionResponse;

export declare namespace ReceiveTranscription {
  export type Raw =
    | SessionStarted.Raw
    | PartialTranscript.Raw
    | EagerEndOfTurn.Raw
    | TurnResumed.Raw
    | CommittedTranscript.Raw
    | DiarizedTranscript.Raw
    | SpeakersMerged.Raw
    | SpeakerNames.Raw
    | CommittedTranscriptWithTimestamps.Raw
    | CommittedTranscriptEntities.Raw
    | RedactedTranscript.Raw
    | EditedTranscript.Raw
    | ScribeWarning.Raw
    | KeytermsUpdated.Raw
    | KeytermsUpdateRejected.Raw
    | ScribeError.Raw
    | ScribeAuthError.Raw
    | ScribeQuotaExceededError.Raw
    | ScribeThrottledError.Raw
    | ScribeUnacceptedTermsError.Raw
    | ScribeRateLimitedError.Raw
    | ScribeQueueOverflowError.Raw
    | ScribeResourceExhaustedError.Raw
    | ScribeSessionTimeLimitExceededError.Raw
    | ScribeInputError.Raw
    | ScribeInvalidRequestError.Raw
    | ScribeChunkSizeExceededError.Raw
    | ScribeInsufficientAudioActivityError.Raw
    | ScribeTranscriberError.Raw;
}
