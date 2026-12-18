import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  autoRebaseAttemptRequest,
  autoRebaseAttemptResponse,
} from '../../api/types/AutoRebaseAttempt';
import type { AutoRebaseOutcome } from './AutoRebaseOutcome';

export const AutoRebaseAttempt: core.serialization.Schema<
  AutoRebaseAttempt.Raw,
  ElevenLabs.AutoRebaseAttempt
> = autoRebaseAttemptResponse;

export declare namespace AutoRebaseAttempt {
  export interface Raw {
    outcome: AutoRebaseOutcome.Raw;
    attempted_at: number;
  }
}
