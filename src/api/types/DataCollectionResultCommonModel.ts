import * as core from '../../core';
import {
  DataCollectionJsonSchemaProperty,
  dataCollectionJsonSchemaProperty,
} from './DataCollectionJsonSchemaProperty';

export interface DataCollectionResultCommonModel {
  dataCollectionId: string;
  name?: string;
  value?: unknown;
  jsonSchema?: DataCollectionJsonSchemaProperty;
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
    core.serialization.lazy(() => dataCollectionJsonSchemaProperty).optional(),
  ),
  rationale: core.serialization.string(),
});
export const dataCollectionResultCommonModelResponse = dataCollectionResultCommonModel;
export const dataCollectionResultCommonModelRequest = dataCollectionResultCommonModel;
