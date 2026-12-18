import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  promptAgentApiModelWorkflowOverrideInputBackupLlmConfigRequest,
  promptAgentApiModelWorkflowOverrideInputBackupLlmConfigResponse,
} from '../../api/types/PromptAgentApiModelWorkflowOverrideInputBackupLlmConfig';
import type { BackupLlmDefault as _BackupLlmDefault } from './BackupLlmDefault';
import type { BackupLlmDisabled as _BackupLlmDisabled } from './BackupLlmDisabled';
import type { BackupLlmOverride as _BackupLlmOverride } from './BackupLlmOverride';

export const PromptAgentApiModelWorkflowOverrideInputBackupLlmConfig: core.serialization.Schema<
  PromptAgentApiModelWorkflowOverrideInputBackupLlmConfig.Raw,
  ElevenLabs.PromptAgentApiModelWorkflowOverrideInputBackupLlmConfig
> = promptAgentApiModelWorkflowOverrideInputBackupLlmConfigResponse;

export declare namespace PromptAgentApiModelWorkflowOverrideInputBackupLlmConfig {
  export type Raw =
    | PromptAgentApiModelWorkflowOverrideInputBackupLlmConfig.Default
    | PromptAgentApiModelWorkflowOverrideInputBackupLlmConfig.Disabled
    | PromptAgentApiModelWorkflowOverrideInputBackupLlmConfig.Override;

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
