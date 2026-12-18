import * as core from '../../core';
import {
  ArrayJsonSchemaPropertyInputPropertyKind,
  arrayJsonSchemaPropertyInputPropertyKind,
} from './ArrayJsonSchemaPropertyInputPropertyKind';
import {
  ArrayJsonSchemaPropertyInputType,
  arrayJsonSchemaPropertyInputType,
} from './ArrayJsonSchemaPropertyInputType';
import {
  ArrayJsonSchemaPropertyInputItems,
  arrayJsonSchemaPropertyInputItems,
} from './ArrayJsonSchemaPropertyInputItems';

export interface ArrayJsonSchemaPropertyInput {
  propertyKind?: ArrayJsonSchemaPropertyInputPropertyKind;
  description?: string;
  /** When set, the entire parameter is populated from this dynamic variable at runtime. Mutually exclusive with description (LLM-provided value), constant_value, and is_omitted. */
  dynamicVariable?: string;
  /** When set, the entire array uses this constant value at runtime. Mutually exclusive with description (LLM-provided array), dynamic_variable, and is_omitted. */
  constantValue?: unknown[];
  /** If true, this parameter will be completely omitted from the request. Only valid for optional parameters. Mutually exclusive with description, dynamic_variable, and constant_value. */
  isOmitted?: boolean;
  type?: ArrayJsonSchemaPropertyInputType;
  /** Schema for array elements. */
  items?: ArrayJsonSchemaPropertyInputItems;
}
const _arrayJsonSchemaPropertyInput = core.serialization.object({
  propertyKind: core.serialization.property(
    'property_kind',
    core.serialization.lazy(() => arrayJsonSchemaPropertyInputPropertyKind).optional(),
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
  type: core.serialization.lazy(() => arrayJsonSchemaPropertyInputType).optional(),
});
export const arrayJsonSchemaPropertyInput: core.serialization.Schema<
  any,
  ArrayJsonSchemaPropertyInput
> = core.serialization.lazyObject(() =>
  _arrayJsonSchemaPropertyInput.extend(
    core.serialization.object({
      items: core.serialization.lazy(() => arrayJsonSchemaPropertyInputItems).optional(),
    }),
  ),
);
export const arrayJsonSchemaPropertyInputResponse = arrayJsonSchemaPropertyInput;
export const arrayJsonSchemaPropertyInputRequest = arrayJsonSchemaPropertyInput;
