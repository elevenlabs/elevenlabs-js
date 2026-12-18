import * as core from '../../core';

export const HidingReason = {
  SmbAssistant: 'smb_assistant',
} as const;

export type HidingReason = (typeof HidingReason)[keyof typeof HidingReason];

export const hidingReason: core.serialization.Schema<any, HidingReason> =
  core.serialization.stringLiteral('smb_assistant');
