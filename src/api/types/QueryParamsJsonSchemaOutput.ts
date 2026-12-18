import * as core from '../../core';
import {
  QueryParamsJsonSchemaOutputPropertiesValue,
  queryParamsJsonSchemaOutputPropertiesValue,
} from './QueryParamsJsonSchemaOutputPropertiesValue';

export interface QueryParamsJsonSchemaOutput {
  properties: Record<string, QueryParamsJsonSchemaOutputPropertiesValue>;
  required?: string[];
}
/**
 * zurg schema for the QueryParamsJsonSchemaOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const queryParamsJsonSchemaOutput: core.serialization.Schema<
  any,
  QueryParamsJsonSchemaOutput
> = core.serialization.object({
  properties: core.serialization.record(
    core.serialization.string(),
    core.serialization.lazy(() => queryParamsJsonSchemaOutputPropertiesValue),
  ),
  required: core.serialization.list(core.serialization.string()).optional(),
});
export const queryParamsJsonSchemaOutputResponse = queryParamsJsonSchemaOutput;
export const queryParamsJsonSchemaOutputRequest = queryParamsJsonSchemaOutput;
