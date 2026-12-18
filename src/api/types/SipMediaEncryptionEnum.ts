import * as core from '../../core';

export const SipMediaEncryptionEnum = {
  Disabled: 'disabled',
  Allowed: 'allowed',
  Required: 'required',
} as const;

export type SipMediaEncryptionEnum =
  (typeof SipMediaEncryptionEnum)[keyof typeof SipMediaEncryptionEnum];

export const sipMediaEncryptionEnum: core.serialization.Schema<any, SipMediaEncryptionEnum> =
  core.serialization.enum_(['disabled', 'allowed', 'required']);
