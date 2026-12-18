import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { backupLlmDisabledPreference } from '../../api/types/BackupLlmDisabledPreference';

export const BackupLlmDisabledPreference: core.serialization.Schema<
  BackupLlmDisabledPreference.Raw,
  ElevenLabs.BackupLlmDisabledPreference
> = backupLlmDisabledPreference;

export declare namespace BackupLlmDisabledPreference {
  export type Raw = 'disabled';
}
