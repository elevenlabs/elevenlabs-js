import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { loadingRequest, loadingResponse } from '../../api/types/Loading';
import type { LoadingState } from './LoadingState';

export const Loading: core.serialization.Schema<Loading.Raw, ElevenLabs.Loading> = loadingResponse;

export declare namespace Loading {
  export interface Raw {
    service_id: string;
    tool_call_id: string;
    tool_name: string;
    tool_description?: string | null;
    parameters: Record<string, unknown>;
    timestamp?: string | null;
    state: LoadingState.Raw;
  }
}
