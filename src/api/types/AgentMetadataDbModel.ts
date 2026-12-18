import * as core from '../../core';
import { AgentDefinitionSource, agentDefinitionSource } from './AgentDefinitionSource';

export interface AgentMetadataDbModel {
  createdAtUnixSecs: number;
  updatedAtUnixSecs: number;
  createdFrom?: AgentDefinitionSource;
  lastUpdatedFrom?: AgentDefinitionSource;
}
/**
 * zurg schema for the AgentMetadataDbModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const agentMetadataDbModel: core.serialization.Schema<any, AgentMetadataDbModel> =
  core.serialization.object({
    createdAtUnixSecs: core.serialization.property(
      'created_at_unix_secs',
      core.serialization.number(),
    ),
    updatedAtUnixSecs: core.serialization.property(
      'updated_at_unix_secs',
      core.serialization.number(),
    ),
    createdFrom: core.serialization.property(
      'created_from',
      core.serialization.lazy(() => agentDefinitionSource).optional(),
    ),
    lastUpdatedFrom: core.serialization.property(
      'last_updated_from',
      core.serialization.lazy(() => agentDefinitionSource).optional(),
    ),
  });
export const agentMetadataDbModelResponse = agentMetadataDbModel;
export const agentMetadataDbModelRequest = agentMetadataDbModel;
