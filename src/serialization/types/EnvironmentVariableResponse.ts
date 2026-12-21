import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  environmentVariableResponseRequest,
  environmentVariableResponseResponse,
} from '../../api/types/EnvironmentVariableResponse';
import type { EnvironmentVariableResponseType } from './EnvironmentVariableResponseType';
import type { EnvironmentVariableResponseValues } from './EnvironmentVariableResponseValues';

export const EnvironmentVariableResponse: core.serialization.Schema<
  EnvironmentVariableResponse.Raw,
  ElevenLabs.EnvironmentVariableResponse
> = environmentVariableResponseResponse;

export declare namespace EnvironmentVariableResponse {
  export interface Raw {
    label: string;
    created_at_unix_secs: number;
    updated_at_unix_secs: number;
    created_by_user_id?: string | null;
    type: EnvironmentVariableResponseType.Raw;
    id: string;
    workspace_id: string;
    values: EnvironmentVariableResponseValues.Raw;
  }
}
