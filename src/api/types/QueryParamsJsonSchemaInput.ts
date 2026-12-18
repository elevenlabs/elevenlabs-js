import * as core from '../../core';
import {
  QueryParamsJsonSchemaInputPropertiesValue,
  queryParamsJsonSchemaInputPropertiesValue,
} from './QueryParamsJsonSchemaInputPropertiesValue';

export interface QueryParamsJsonSchemaInput {
  properties: Record<string, QueryParamsJsonSchemaInputPropertiesValue>;
  required?: string[];
}
/**
 * zurg schema for the QueryParamsJsonSchemaInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const queryParamsJsonSchemaInput: core.serialization.Schema<
  any,
  QueryParamsJsonSchemaInput
> = core.serialization.object({
  properties: core.serialization.record(
    core.serialization.string(),
    core.serialization.lazy(() => queryParamsJsonSchemaInputPropertiesValue),
  ),
  required: core.serialization.list(core.serialization.string()).optional(),
});
export const queryParamsJsonSchemaInputResponse = queryParamsJsonSchemaInput;
export const queryParamsJsonSchemaInputRequest = queryParamsJsonSchemaInput;
