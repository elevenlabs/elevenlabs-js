import * as core from '../../core';

export interface SmbClientAccessConfig {
  enableSecureMode?: boolean;
  identityVerificationEnabled?: boolean;
  identityVerificationEmailEnabled?: boolean;
  identityVerificationSmsEnabled?: boolean;
}
/**
 * zurg schema for the SmbClientAccessConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const smbClientAccessConfig: core.serialization.Schema<any, SmbClientAccessConfig> =
  core.serialization.object({
    enableSecureMode: core.serialization.property(
      'enable_secure_mode',
      core.serialization.boolean().optional(),
    ),
    identityVerificationEnabled: core.serialization.property(
      'identity_verification_enabled',
      core.serialization.boolean().optional(),
    ),
    identityVerificationEmailEnabled: core.serialization.property(
      'identity_verification_email_enabled',
      core.serialization.boolean().optional(),
    ),
    identityVerificationSmsEnabled: core.serialization.property(
      'identity_verification_sms_enabled',
      core.serialization.boolean().optional(),
    ),
  });
export const smbClientAccessConfigResponse = smbClientAccessConfig;
export const smbClientAccessConfigRequest = smbClientAccessConfig;
