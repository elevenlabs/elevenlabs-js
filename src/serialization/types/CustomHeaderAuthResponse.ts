import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  customHeaderAuthResponseRequest,
  customHeaderAuthResponseResponse,
} from '../../api/types/CustomHeaderAuthResponse';
import type { AuthConnectionDependencies } from './AuthConnectionDependencies';
import type { AuthConnectionStatus } from './AuthConnectionStatus';

export const CustomHeaderAuthResponse: core.serialization.Schema<
  CustomHeaderAuthResponse.Raw,
  ElevenLabs.CustomHeaderAuthResponse
> = customHeaderAuthResponseResponse;

export declare namespace CustomHeaderAuthResponse {
  export interface Raw {
    name: string;
    provider: string;
    header_name: string;
    id: string;
    used_by?: AuthConnectionDependencies.Raw | null;
    status?: AuthConnectionStatus.Raw | null;
    status_detail?: string | null;
    status_updated_at?: string | null;
  }
}
