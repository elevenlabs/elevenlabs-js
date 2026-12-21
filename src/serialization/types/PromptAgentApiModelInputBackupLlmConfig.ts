import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  promptAgentApiModelInputBackupLlmConfigRequest,
  promptAgentApiModelInputBackupLlmConfigResponse,
} from '../../api/types/PromptAgentApiModelInputBackupLlmConfig';
import type { BackupLlmDefault as _BackupLlmDefault } from './BackupLlmDefault';
import type { BackupLlmDisabled as _BackupLlmDisabled } from './BackupLlmDisabled';
import type { BackupLlmOverride as _BackupLlmOverride } from './BackupLlmOverride';

export const PromptAgentApiModelInputBackupLlmConfig: core.serialization.Schema<
  PromptAgentApiModelInputBackupLlmConfig.Raw,
  ElevenLabs.PromptAgentApiModelInputBackupLlmConfig
> = promptAgentApiModelInputBackupLlmConfigResponse;

export declare namespace PromptAgentApiModelInputBackupLlmConfig {
  export type Raw =
    | PromptAgentApiModelInputBackupLlmConfig.Default
    | PromptAgentApiModelInputBackupLlmConfig.Disabled
    | PromptAgentApiModelInputBackupLlmConfig.Override;

  export interface Default extends _BackupLlmDefault.Raw {
    preference: 'default';
  }
  export interface Disabled extends _BackupLlmDisabled.Raw {
    preference: 'disabled';
  }
  export interface Override extends _BackupLlmOverride.Raw {
    preference: 'override';
  }
}
