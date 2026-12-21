import * as core from '../../core';

export const BackupLlmDefaultPreference = {
  Default: 'default',
} as const;

export type BackupLlmDefaultPreference =
  (typeof BackupLlmDefaultPreference)[keyof typeof BackupLlmDefaultPreference];

export const backupLlmDefaultPreference: core.serialization.Schema<
  any,
  BackupLlmDefaultPreference
> = core.serialization.stringLiteral('default');
