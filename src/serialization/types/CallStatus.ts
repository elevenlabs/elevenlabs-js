import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { callStatus } from '../../api/types/CallStatus';

export const CallStatus: core.serialization.Schema<CallStatus.Raw, ElevenLabs.CallStatus> =
  callStatus;

export declare namespace CallStatus {
  export type Raw = 'queued' | 'submitted' | 'completed' | 'cancelled' | 'attention';
}
