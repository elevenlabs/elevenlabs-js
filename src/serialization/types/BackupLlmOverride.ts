import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  backupLlmOverrideRequest,
  backupLlmOverrideResponse,
} from '../../api/types/BackupLlmOverride';
import type { BackupLlmOverridePreference } from './BackupLlmOverridePreference';
import type { Llm } from './Llm';

export const BackupLlmOverride: core.serialization.Schema<
  BackupLlmOverride.Raw,
  ElevenLabs.BackupLlmOverride
> = backupLlmOverrideResponse as unknown as core.serialization.Schema<
  BackupLlmOverride.Raw,
  ElevenLabs.BackupLlmOverride
>;

export declare namespace BackupLlmOverride {
  export interface Raw {
    preference?: BackupLlmOverridePreference.Raw | null;
    order: Llm.Raw[];
  }
}
