import * as core from '../../core';

export const PhoneVoiceConfigOutputMode = {
  Voice: 'voice',
} as const;

export type PhoneVoiceConfigOutputMode =
  (typeof PhoneVoiceConfigOutputMode)[keyof typeof PhoneVoiceConfigOutputMode];

export const phoneVoiceConfigOutputMode: core.serialization.Schema<
  any,
  PhoneVoiceConfigOutputMode
> = core.serialization.stringLiteral('voice');
