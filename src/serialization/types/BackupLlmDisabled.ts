import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  backupLlmDisabledRequest,
  backupLlmDisabledResponse,
} from '../../api/types/BackupLlmDisabled';
import type { BackupLlmDisabledPreference } from './BackupLlmDisabledPreference';

export const BackupLlmDisabled: core.serialization.Schema<
  BackupLlmDisabled.Raw,
  ElevenLabs.BackupLlmDisabled
> = backupLlmDisabledResponse as unknown as core.serialization.Schema<
  BackupLlmDisabled.Raw,
  ElevenLabs.BackupLlmDisabled
>;

export declare namespace BackupLlmDisabled {
  export interface Raw {
    preference?: BackupLlmDisabledPreference.Raw | null;
  }
}
