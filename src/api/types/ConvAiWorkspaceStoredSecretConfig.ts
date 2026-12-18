import * as core from '../../core';
import {
  ConvAiWorkspaceStoredSecretConfigType,
  convAiWorkspaceStoredSecretConfigType,
} from './ConvAiWorkspaceStoredSecretConfigType';
import {
  ConvAiStoredSecretDependencies,
  convAiStoredSecretDependencies,
} from './ConvAiStoredSecretDependencies';

export interface ConvAiWorkspaceStoredSecretConfig {
  type: ConvAiWorkspaceStoredSecretConfigType;
  secretId: string;
  name: string;
  usedBy: ConvAiStoredSecretDependencies;
}
/**
 * zurg schema for the ConvAiWorkspaceStoredSecretConfig model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const convAiWorkspaceStoredSecretConfig: core.serialization.Schema<
  any,
  ConvAiWorkspaceStoredSecretConfig
> = core.serialization.object({
  type: core.serialization.lazy(() => convAiWorkspaceStoredSecretConfigType),
  secretId: core.serialization.property('secret_id', core.serialization.string()),
  name: core.serialization.string(),
  usedBy: core.serialization.property(
    'used_by',
    core.serialization.lazy(() => convAiStoredSecretDependencies),
  ),
});
export const convAiWorkspaceStoredSecretConfigResponse = convAiWorkspaceStoredSecretConfig;
export const convAiWorkspaceStoredSecretConfigRequest = convAiWorkspaceStoredSecretConfig;
