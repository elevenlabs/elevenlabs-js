import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { successRequest, successResponse } from '../../api/types/Success';
import type { SuccessState } from './SuccessState';

export const Success: core.serialization.Schema<Success.Raw, ElevenLabs.Success> = successResponse;

export declare namespace Success {
  export interface Raw {
    service_id: string;
    tool_call_id: string;
    tool_name: string;
    tool_description?: string | null;
    parameters: Record<string, unknown>;
    timestamp?: string | null;
    state: SuccessState.Raw;
    result: Record<string, unknown>[];
  }
}
