import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { backupLlmOverridePreference } from '../../api/types/BackupLlmOverridePreference';

export const BackupLlmOverridePreference: core.serialization.Schema<
  BackupLlmOverridePreference.Raw,
  ElevenLabs.BackupLlmOverridePreference
> = backupLlmOverridePreference;

export declare namespace BackupLlmOverridePreference {
  export type Raw = 'override';
}
