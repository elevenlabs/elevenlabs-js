import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  callingIntervalPolicyRequest,
  callingIntervalPolicyResponse,
} from '../../api/types/CallingIntervalPolicy';

export const CallingIntervalPolicy: core.serialization.Schema<
  CallingIntervalPolicy.Raw,
  ElevenLabs.CallingIntervalPolicy
> = callingIntervalPolicyResponse;

export declare namespace CallingIntervalPolicy {
  export interface Raw {
    start: string;
    end: string;
  }
}
