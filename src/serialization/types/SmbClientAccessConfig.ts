import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  smbClientAccessConfigRequest,
  smbClientAccessConfigResponse,
} from '../../api/types/SmbClientAccessConfig';

export const SmbClientAccessConfig: core.serialization.Schema<
  SmbClientAccessConfig.Raw,
  ElevenLabs.SmbClientAccessConfig
> = smbClientAccessConfigResponse;

export declare namespace SmbClientAccessConfig {
  export interface Raw {
    enable_secure_mode?: boolean | null;
    identity_verification_enabled?: boolean | null;
    identity_verification_email_enabled?: boolean | null;
    identity_verification_sms_enabled?: boolean | null;
  }
}
