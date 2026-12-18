import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { scribeSessionTimeLimitExceededErrorMessageType } from '../../api/types/ScribeSessionTimeLimitExceededErrorMessageType';

export const ScribeSessionTimeLimitExceededErrorMessageType: core.serialization.Schema<
  ScribeSessionTimeLimitExceededErrorMessageType.Raw,
  ElevenLabs.ScribeSessionTimeLimitExceededErrorMessageType
> = scribeSessionTimeLimitExceededErrorMessageType;

export declare namespace ScribeSessionTimeLimitExceededErrorMessageType {
  export type Raw = 'session_time_limit_exceeded';
}
