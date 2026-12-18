import * as core from '../../../../core';
import { SessionStarted, sessionStarted } from '../../../types/SessionStarted';
import { PartialTranscript, partialTranscript } from '../../../types/PartialTranscript';
import { EagerEndOfTurn, eagerEndOfTurn } from '../../../types/EagerEndOfTurn';
import { TurnResumed, turnResumed } from '../../../types/TurnResumed';
import { CommittedTranscript, committedTranscript } from '../../../types/CommittedTranscript';
import { DiarizedTranscript, diarizedTranscript } from '../../../types/DiarizedTranscript';
import { SpeakersMerged, speakersMerged } from '../../../types/SpeakersMerged';
import { SpeakerNames, speakerNames } from '../../../types/SpeakerNames';
import {
  CommittedTranscriptWithTimestamps,
  committedTranscriptWithTimestamps,
} from '../../../types/CommittedTranscriptWithTimestamps';
import {
  CommittedTranscriptEntities,
  committedTranscriptEntities,
} from '../../../types/CommittedTranscriptEntities';
import { RedactedTranscript, redactedTranscript } from '../../../types/RedactedTranscript';
import { EditedTranscript, editedTranscript } from '../../../types/EditedTranscript';
import { ScribeWarning, scribeWarning } from '../../../types/ScribeWarning';
import { KeytermsUpdated, keytermsUpdated } from '../../../types/KeytermsUpdated';
import {
  KeytermsUpdateRejected,
  keytermsUpdateRejected,
} from '../../../types/KeytermsUpdateRejected';
import { ScribeError, scribeError } from '../../../types/ScribeError';
import { ScribeAuthError, scribeAuthError } from '../../../types/ScribeAuthError';
import {
  ScribeQuotaExceededError,
  scribeQuotaExceededError,
} from '../../../types/ScribeQuotaExceededError';
import { ScribeThrottledError, scribeThrottledError } from '../../../types/ScribeThrottledError';
import {
  ScribeUnacceptedTermsError,
  scribeUnacceptedTermsError,
} from '../../../types/ScribeUnacceptedTermsError';
import {
  ScribeRateLimitedError,
  scribeRateLimitedError,
} from '../../../types/ScribeRateLimitedError';
import {
  ScribeQueueOverflowError,
  scribeQueueOverflowError,
} from '../../../types/ScribeQueueOverflowError';
import {
  ScribeResourceExhaustedError,
  scribeResourceExhaustedError,
} from '../../../types/ScribeResourceExhaustedError';
import {
  ScribeSessionTimeLimitExceededError,
  scribeSessionTimeLimitExceededError,
} from '../../../types/ScribeSessionTimeLimitExceededError';
import { ScribeInputError, scribeInputError } from '../../../types/ScribeInputError';
import {
  ScribeInvalidRequestError,
  scribeInvalidRequestError,
} from '../../../types/ScribeInvalidRequestError';
import {
  ScribeChunkSizeExceededError,
  scribeChunkSizeExceededError,
} from '../../../types/ScribeChunkSizeExceededError';
import {
  ScribeInsufficientAudioActivityError,
  scribeInsufficientAudioActivityError,
} from '../../../types/ScribeInsufficientAudioActivityError';
import {
  ScribeTranscriberError,
  scribeTranscriberError,
} from '../../../types/ScribeTranscriberError';

export type ReceiveTranscription =
  | SessionStarted
  | PartialTranscript
  | EagerEndOfTurn
  | TurnResumed
  | CommittedTranscript
  | DiarizedTranscript
  | SpeakersMerged
  | SpeakerNames
  | CommittedTranscriptWithTimestamps
  | CommittedTranscriptEntities
  | RedactedTranscript
  | EditedTranscript
  | ScribeWarning
  | KeytermsUpdated
  | KeytermsUpdateRejected
  | ScribeError
  | ScribeAuthError
  | ScribeQuotaExceededError
  | ScribeThrottledError
  | ScribeUnacceptedTermsError
  | ScribeRateLimitedError
  | ScribeQueueOverflowError
  | ScribeResourceExhaustedError
  | ScribeSessionTimeLimitExceededError
  | ScribeInputError
  | ScribeInvalidRequestError
  | ScribeChunkSizeExceededError
  | ScribeInsufficientAudioActivityError
  | ScribeTranscriberError;

export const receiveTranscription: core.serialization.Schema<any, ReceiveTranscription> =
  core.serialization.undiscriminatedUnion([
    core.serialization.lazy(() => sessionStarted),
    core.serialization.lazy(() => partialTranscript),
    core.serialization.lazy(() => eagerEndOfTurn),
    core.serialization.lazy(() => turnResumed),
    core.serialization.lazy(() => committedTranscript),
    core.serialization.lazy(() => diarizedTranscript),
    core.serialization.lazy(() => speakersMerged),
    core.serialization.lazy(() => speakerNames),
    core.serialization.lazy(() => committedTranscriptWithTimestamps),
    core.serialization.lazy(() => committedTranscriptEntities),
    core.serialization.lazy(() => redactedTranscript),
    core.serialization.lazy(() => editedTranscript),
    core.serialization.lazy(() => scribeWarning),
    core.serialization.lazy(() => keytermsUpdated),
    core.serialization.lazy(() => keytermsUpdateRejected),
    core.serialization.lazy(() => scribeError),
    core.serialization.lazy(() => scribeAuthError),
    core.serialization.lazy(() => scribeQuotaExceededError),
    core.serialization.lazy(() => scribeThrottledError),
    core.serialization.lazy(() => scribeUnacceptedTermsError),
    core.serialization.lazy(() => scribeRateLimitedError),
    core.serialization.lazy(() => scribeQueueOverflowError),
    core.serialization.lazy(() => scribeResourceExhaustedError),
    core.serialization.lazy(() => scribeSessionTimeLimitExceededError),
    core.serialization.lazy(() => scribeInputError),
    core.serialization.lazy(() => scribeInvalidRequestError),
    core.serialization.lazy(() => scribeChunkSizeExceededError),
    core.serialization.lazy(() => scribeInsufficientAudioActivityError),
    core.serialization.lazy(() => scribeTranscriberError),
  ]);
export const receiveTranscriptionResponse = receiveTranscription;
export const receiveTranscriptionRequest = receiveTranscription;
