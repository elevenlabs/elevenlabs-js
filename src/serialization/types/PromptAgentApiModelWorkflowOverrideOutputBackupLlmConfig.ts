import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  promptAgentApiModelWorkflowOverrideOutputBackupLlmConfigRequest,
  promptAgentApiModelWorkflowOverrideOutputBackupLlmConfigResponse,
} from '../../api/types/PromptAgentApiModelWorkflowOverrideOutputBackupLlmConfig';
import type { BackupLlmDefault as _BackupLlmDefault } from './BackupLlmDefault';
import type { BackupLlmDisabled as _BackupLlmDisabled } from './BackupLlmDisabled';
import type { BackupLlmOverride as _BackupLlmOverride } from './BackupLlmOverride';

export const PromptAgentApiModelWorkflowOverrideOutputBackupLlmConfig: core.serialization.Schema<
  PromptAgentApiModelWorkflowOverrideOutputBackupLlmConfig.Raw,
  ElevenLabs.PromptAgentApiModelWorkflowOverrideOutputBackupLlmConfig
> = promptAgentApiModelWorkflowOverrideOutputBackupLlmConfigResponse;

export declare namespace PromptAgentApiModelWorkflowOverrideOutputBackupLlmConfig {
  export type Raw =
    | PromptAgentApiModelWorkflowOverrideOutputBackupLlmConfig.Default
    | PromptAgentApiModelWorkflowOverrideOutputBackupLlmConfig.Disabled
    | PromptAgentApiModelWorkflowOverrideOutputBackupLlmConfig.Override;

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
