import * as core from '../../core';

export const BackupLlmDisabledPreference = {
  Disabled: 'disabled',
} as const;

export type BackupLlmDisabledPreference =
  (typeof BackupLlmDisabledPreference)[keyof typeof BackupLlmDisabledPreference];

export const backupLlmDisabledPreference: core.serialization.Schema<
  any,
  BackupLlmDisabledPreference
> = core.serialization.stringLiteral('disabled');
