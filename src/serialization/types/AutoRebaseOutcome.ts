import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { autoRebaseOutcome } from '../../api/types/AutoRebaseOutcome';

export const AutoRebaseOutcome: core.serialization.Schema<
  AutoRebaseOutcome.Raw,
  ElevenLabs.AutoRebaseOutcome
> = autoRebaseOutcome;

export declare namespace AutoRebaseOutcome {
  export type Raw = 'succeeded' | 'conflict' | 'no_common_ancestor' | 'rejected' | 'error';
}
