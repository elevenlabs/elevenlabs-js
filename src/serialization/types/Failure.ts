import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { failureRequest, failureResponse } from '../../api/types/Failure';
import type { FailureState } from './FailureState';

export const Failure: core.serialization.Schema<Failure.Raw, ElevenLabs.Failure> = failureResponse;

export declare namespace Failure {
  export interface Raw {
    service_id: string;
    tool_call_id: string;
    tool_name: string;
    tool_description?: string | null;
    parameters: Record<string, unknown>;
    timestamp?: string | null;
    state: FailureState.Raw;
    error_message: string;
  }
}
