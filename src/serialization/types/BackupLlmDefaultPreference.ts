import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { backupLlmDefaultPreference } from '../../api/types/BackupLlmDefaultPreference';

export const BackupLlmDefaultPreference: core.serialization.Schema<
  BackupLlmDefaultPreference.Raw,
  ElevenLabs.BackupLlmDefaultPreference
> = backupLlmDefaultPreference;

export declare namespace BackupLlmDefaultPreference {
  export type Raw = 'default';
}
