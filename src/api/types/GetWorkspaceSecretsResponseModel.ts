import * as core from '../../core';
import {
  ConvAiWorkspaceStoredSecretConfig,
  convAiWorkspaceStoredSecretConfig,
} from './ConvAiWorkspaceStoredSecretConfig';

export interface GetWorkspaceSecretsResponseModel {
  secrets: ConvAiWorkspaceStoredSecretConfig[];
  /** Cursor for fetching the next page of secrets */
  nextCursor?: string;
}
/**
 * zurg schema for the GetWorkspaceSecretsResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getWorkspaceSecretsResponseModel: core.serialization.Schema<
  any,
  GetWorkspaceSecretsResponseModel
> = core.serialization.object({
  secrets: core.serialization.list(
    core.serialization.lazy(() => convAiWorkspaceStoredSecretConfig),
  ),
  nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
});
export const getWorkspaceSecretsResponseModelResponse = getWorkspaceSecretsResponseModel;
export const getWorkspaceSecretsResponseModelRequest = getWorkspaceSecretsResponseModel;
