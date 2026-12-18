import * as core from '../../core';

export const VoiceSafetyControl = {
  None: 'NONE',
  Ban: 'BAN',
  Captcha: 'CAPTCHA',
  EnterpriseBan: 'ENTERPRISE_BAN',
  EnterpriseCaptcha: 'ENTERPRISE_CAPTCHA',
} as const;

export type VoiceSafetyControl = (typeof VoiceSafetyControl)[keyof typeof VoiceSafetyControl];

export const voiceSafetyControl: core.serialization.Schema<any, VoiceSafetyControl> =
  core.serialization.enum_(['NONE', 'BAN', 'CAPTCHA', 'ENTERPRISE_BAN', 'ENTERPRISE_CAPTCHA']);
