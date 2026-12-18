import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { authSettingsRequest, authSettingsResponse } from '../../api/types/AuthSettings';
import type { AllowlistItem } from './AllowlistItem';

export const AuthSettings: core.serialization.Schema<AuthSettings.Raw, ElevenLabs.AuthSettings> =
  authSettingsResponse;

export declare namespace AuthSettings {
  export interface Raw {
    enable_auth?: boolean | null;
    allowlist?: AllowlistItem.Raw[] | null;
    require_origin_header?: boolean | null;
    shareable_token?: string | null;
  }
}
