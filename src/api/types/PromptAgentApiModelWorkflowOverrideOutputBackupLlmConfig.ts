import * as core from '../../core';
import { BackupLlmDefault as _BackupLlmDefault, backupLlmDefault } from './BackupLlmDefault';
import { BackupLlmDisabled as _BackupLlmDisabled, backupLlmDisabled } from './BackupLlmDisabled';
import { BackupLlmOverride as _BackupLlmOverride, backupLlmOverride } from './BackupLlmOverride';

/**
 * Configuration for backup LLM cascading. Can be disabled, use system defaults, or specify custom order.
 */
export type PromptAgentApiModelWorkflowOverrideOutputBackupLlmConfig =
  | PromptAgentApiModelWorkflowOverrideOutputBackupLlmConfig.Default
  | PromptAgentApiModelWorkflowOverrideOutputBackupLlmConfig.Disabled
  | PromptAgentApiModelWorkflowOverrideOutputBackupLlmConfig.Override;

export namespace PromptAgentApiModelWorkflowOverrideOutputBackupLlmConfig {
  export interface Default extends _BackupLlmDefault {
    preference: 'default';
  }
  export interface Disabled extends _BackupLlmDisabled {
    preference: 'disabled';
  }
  export interface Override extends _BackupLlmOverride {
    preference: 'override';
  }
}

export const promptAgentApiModelWorkflowOverrideOutputBackupLlmConfig: core.serialization.Schema<
  any,
  PromptAgentApiModelWorkflowOverrideOutputBackupLlmConfig
> = core.serialization.union(core.serialization.discriminant('preference', 'preference'), {
  default: core.serialization.lazyObject(
    () => backupLlmDefault as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  disabled: core.serialization.lazyObject(
    () => backupLlmDisabled as unknown as core.serialization.ObjectSchema<any, any>,
  ),
  override: core.serialization.lazyObject(
    () => backupLlmOverride as unknown as core.serialization.ObjectSchema<any, any>,
  ),
});
export const promptAgentApiModelWorkflowOverrideOutputBackupLlmConfigResponse =
  promptAgentApiModelWorkflowOverrideOutputBackupLlmConfig;
export const promptAgentApiModelWorkflowOverrideOutputBackupLlmConfigRequest =
  promptAgentApiModelWorkflowOverrideOutputBackupLlmConfig;
