import * as core from '../../core';
import {
  QueryArrayJsonSchemaPropertyInputPropertyKind,
  queryArrayJsonSchemaPropertyInputPropertyKind,
} from './QueryArrayJsonSchemaPropertyInputPropertyKind';
import {
  QueryArrayJsonSchemaPropertyInputType,
  queryArrayJsonSchemaPropertyInputType,
} from './QueryArrayJsonSchemaPropertyInputType';
import {
  QueryArrayJsonSchemaPropertyInputItems,
  queryArrayJsonSchemaPropertyInputItems,
} from './QueryArrayJsonSchemaPropertyInputItems';

/**
 * A query param holding several literals, sent as a repeated key (?a=x&a=y).
 */
export interface QueryArrayJsonSchemaPropertyInput {
  propertyKind?: QueryArrayJsonSchemaPropertyInputPropertyKind;
  description?: string;
  /** When set, the entire parameter is populated from this dynamic variable at runtime. Mutually exclusive with description (LLM-provided value), constant_value, and is_omitted. */
  dynamicVariable?: string;
  /** When set, the entire array uses this constant value at runtime. Mutually exclusive with description (LLM-provided array), dynamic_variable, and is_omitted. */
  constantValue?: unknown[];
  /** If true, this parameter will be completely omitted from the request. Only valid for optional parameters. Mutually exclusive with description, dynamic_variable, and constant_value. */
  isOmitted?: boolean;
  type: QueryArrayJsonSchemaPropertyInputType;
  /** Schema for each value; must be a string, number or boolean. */
  items?: QueryArrayJsonSchemaPropertyInputItems;
}
/**
 * zurg schema for the QueryArrayJsonSchemaPropertyInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const queryArrayJsonSchemaPropertyInput: core.serialization.Schema<
  any,
  QueryArrayJsonSchemaPropertyInput
> = core.serialization.object({
  propertyKind: core.serialization.property(
    'property_kind',
    core.serialization.lazy(() => queryArrayJsonSchemaPropertyInputPropertyKind).optional(),
  ),
  description: core.serialization.string().optional(),
  dynamicVariable: core.serialization.property(
    'dynamic_variable',
    core.serialization.string().optional(),
  ),
  constantValue: core.serialization.property(
    'constant_value',
    core.serialization.list(core.serialization.unknown()).optional(),
  ),
  isOmitted: core.serialization.property('is_omitted', core.serialization.boolean().optional()),
  type: core.serialization.lazy(() => queryArrayJsonSchemaPropertyInputType),
  items: core.serialization.lazy(() => queryArrayJsonSchemaPropertyInputItems).optional(),
});
export const queryArrayJsonSchemaPropertyInputResponse = queryArrayJsonSchemaPropertyInput;
export const queryArrayJsonSchemaPropertyInputRequest = queryArrayJsonSchemaPropertyInput;
