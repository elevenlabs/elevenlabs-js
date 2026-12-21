import * as core from '../../core';

export const PhoneVoiceConfigInputMode = {
  Voice: 'voice',
} as const;

export type PhoneVoiceConfigInputMode =
  (typeof PhoneVoiceConfigInputMode)[keyof typeof PhoneVoiceConfigInputMode];

export const phoneVoiceConfigInputMode: core.serialization.Schema<any, PhoneVoiceConfigInputMode> =
  core.serialization.stringLiteral('voice');
