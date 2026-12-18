import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  environmentVariablesListResponseRequest,
  environmentVariablesListResponseResponse,
} from '../../api/types/EnvironmentVariablesListResponse';
import type { EnvironmentVariableResponse } from './EnvironmentVariableResponse';

export const EnvironmentVariablesListResponse: core.serialization.Schema<
  EnvironmentVariablesListResponse.Raw,
  ElevenLabs.EnvironmentVariablesListResponse
> = environmentVariablesListResponseResponse;

export declare namespace EnvironmentVariablesListResponse {
  export interface Raw {
    environment_variables: EnvironmentVariableResponse.Raw[];
    next_cursor?: string | null;
    has_more: boolean;
  }
}
