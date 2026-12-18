import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  bearerAuthResponseRequest,
  bearerAuthResponseResponse,
} from '../../api/types/BearerAuthResponse';
import type { AuthConnectionDependencies } from './AuthConnectionDependencies';
import type { AuthConnectionStatus } from './AuthConnectionStatus';

export const BearerAuthResponse: core.serialization.Schema<
  BearerAuthResponse.Raw,
  ElevenLabs.BearerAuthResponse
> = bearerAuthResponseResponse;

export declare namespace BearerAuthResponse {
  export interface Raw {
    name: string;
    provider: string;
    id: string;
    used_by?: AuthConnectionDependencies.Raw | null;
    status?: AuthConnectionStatus.Raw | null;
    status_detail?: string | null;
    status_updated_at?: string | null;
  }
}
