import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  environmentResponseRequest,
  environmentResponseResponse,
} from '../../api/types/EnvironmentResponse';

export const EnvironmentResponse: core.serialization.Schema<
  EnvironmentResponse.Raw,
  ElevenLabs.EnvironmentResponse
> = environmentResponseResponse;

export declare namespace EnvironmentResponse {
  export interface Raw {
    name: string;
    updated_at_unix_secs?: number | null;
    created_by_user_id?: string | null;
  }
}
