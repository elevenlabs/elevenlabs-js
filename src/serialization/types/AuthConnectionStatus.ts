import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { authConnectionStatus } from '../../api/types/AuthConnectionStatus';

export const AuthConnectionStatus: core.serialization.Schema<
  AuthConnectionStatus.Raw,
  ElevenLabs.AuthConnectionStatus
> = authConnectionStatus;

export declare namespace AuthConnectionStatus {
  export type Raw = 'active' | 'refresh_failed' | 'revoked' | 'credential_invalid';
}
