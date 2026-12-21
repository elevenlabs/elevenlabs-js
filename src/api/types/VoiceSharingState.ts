import * as core from '../../core';

export const VoiceSharingState = {
  Enabled: 'enabled',
  Disabled: 'disabled',
  Copied: 'copied',
  CopiedDisabled: 'copied_disabled',
} as const;

export type VoiceSharingState = (typeof VoiceSharingState)[keyof typeof VoiceSharingState];

export const voiceSharingState: core.serialization.Schema<any, VoiceSharingState> =
  core.serialization.enum_(['enabled', 'disabled', 'copied', 'copied_disabled']);
