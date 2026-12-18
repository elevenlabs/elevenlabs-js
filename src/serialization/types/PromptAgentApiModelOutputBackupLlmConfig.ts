import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  promptAgentApiModelOutputBackupLlmConfigRequest,
  promptAgentApiModelOutputBackupLlmConfigResponse,
} from '../../api/types/PromptAgentApiModelOutputBackupLlmConfig';
import type { BackupLlmDefault as _BackupLlmDefault } from './BackupLlmDefault';
import type { BackupLlmDisabled as _BackupLlmDisabled } from './BackupLlmDisabled';
import type { BackupLlmOverride as _BackupLlmOverride } from './BackupLlmOverride';

export const PromptAgentApiModelOutputBackupLlmConfig: core.serialization.Schema<
  PromptAgentApiModelOutputBackupLlmConfig.Raw,
  ElevenLabs.PromptAgentApiModelOutputBackupLlmConfig
> = promptAgentApiModelOutputBackupLlmConfigResponse;

export declare namespace PromptAgentApiModelOutputBackupLlmConfig {
  export type Raw =
    | PromptAgentApiModelOutputBackupLlmConfig.Default
    | PromptAgentApiModelOutputBackupLlmConfig.Disabled
    | PromptAgentApiModelOutputBackupLlmConfig.Override;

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
