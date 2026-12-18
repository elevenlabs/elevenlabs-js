import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { callResult } from '../../api/types/CallResult';

export const CallResult: core.serialization.Schema<CallResult.Raw, ElevenLabs.CallResult> =
  callResult;

export declare namespace CallResult {
  export type Raw = 'answered' | 'voicemail' | 'busy' | 'no_answer' | 'failed';
}
