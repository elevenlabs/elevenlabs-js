import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  basicAuthResponseRequest,
  basicAuthResponseResponse,
} from '../../api/types/BasicAuthResponse';
import type { AuthConnectionDependencies } from './AuthConnectionDependencies';
import type { AuthConnectionStatus } from './AuthConnectionStatus';

export const BasicAuthResponse: core.serialization.Schema<
  BasicAuthResponse.Raw,
  ElevenLabs.BasicAuthResponse
> = basicAuthResponseResponse;

export declare namespace BasicAuthResponse {
  export interface Raw {
    name: string;
    provider: string;
    username: string;
    id: string;
    used_by?: AuthConnectionDependencies.Raw | null;
    status?: AuthConnectionStatus.Raw | null;
    status_detail?: string | null;
    status_updated_at?: string | null;
  }
}
