import * as core from '../../core';
import { LiteralJsonSchemaProperty, literalJsonSchemaProperty } from './LiteralJsonSchemaProperty';

export interface DataCollectionResultCommonModel {
  dataCollectionId: string;
  name?: string;
  value?: unknown;
  jsonSchema?: LiteralJsonSchemaProperty;
  rationale: string;
}
/**
 * zurg schema for the DataCollectionResultCommonModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dataCollectionResultCommonModel: core.serialization.Schema<
  any,
  DataCollectionResultCommonModel
> = core.serialization.object({
  dataCollectionId: core.serialization.property('data_collection_id', core.serialization.string()),
  name: core.serialization.string().optional(),
  value: core.serialization.unknown().optional(),
  jsonSchema: core.serialization.property(
    'json_schema',
    core.serialization.lazy(() => literalJsonSchemaProperty).optional(),
  ),
  rationale: core.serialization.string(),
});
export const dataCollectionResultCommonModelResponse = dataCollectionResultCommonModel;
export const dataCollectionResultCommonModelRequest = dataCollectionResultCommonModel;
