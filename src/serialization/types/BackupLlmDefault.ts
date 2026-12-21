import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  backupLlmDefaultRequest,
  backupLlmDefaultResponse,
} from '../../api/types/BackupLlmDefault';
import type { BackupLlmDefaultPreference } from './BackupLlmDefaultPreference';

export const BackupLlmDefault: core.serialization.Schema<
  BackupLlmDefault.Raw,
  ElevenLabs.BackupLlmDefault
> = backupLlmDefaultResponse as unknown as core.serialization.Schema<
  BackupLlmDefault.Raw,
  ElevenLabs.BackupLlmDefault
>;

export declare namespace BackupLlmDefault {
  export interface Raw {
    preference?: BackupLlmDefaultPreference.Raw | null;
  }
}
