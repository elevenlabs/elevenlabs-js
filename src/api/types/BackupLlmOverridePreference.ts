import * as core from '../../core';

export const BackupLlmOverridePreference = {
  Override: 'override',
} as const;

export type BackupLlmOverridePreference =
  (typeof BackupLlmOverridePreference)[keyof typeof BackupLlmOverridePreference];

export const backupLlmOverridePreference: core.serialization.Schema<
  any,
  BackupLlmOverridePreference
> = core.serialization.stringLiteral('override');
