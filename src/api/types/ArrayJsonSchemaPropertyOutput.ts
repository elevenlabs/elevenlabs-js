import * as core from '../../core';
import {
  ArrayJsonSchemaPropertyOutputType,
  arrayJsonSchemaPropertyOutputType,
} from './ArrayJsonSchemaPropertyOutputType';
import {
  ArrayJsonSchemaPropertyOutputItems,
  arrayJsonSchemaPropertyOutputItems,
} from './ArrayJsonSchemaPropertyOutputItems';

export interface ArrayJsonSchemaPropertyOutput {
  description?: string;
  /** When set, the entire parameter is populated from this dynamic variable at runtime. Mutually exclusive with description (LLM-provided value), constant_value, and is_omitted. */
  dynamicVariable?: string;
  /** When set, the entire array uses this constant value at runtime. Mutually exclusive with description (LLM-provided array), dynamic_variable, and is_omitted. */
  constantValue?: unknown[];
  /** If true, this parameter will be completely omitted from the request. Only valid for optional parameters. Mutually exclusive with description, dynamic_variable, and constant_value. */
  isOmitted?: boolean;
  type?: ArrayJsonSchemaPropertyOutputType;
  /** Schema for array elements. */
  items?: ArrayJsonSchemaPropertyOutputItems;
}
const _arrayJsonSchemaPropertyOutput = core.serialization.object({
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
  type: core.serialization.lazy(() => arrayJsonSchemaPropertyOutputType).optional(),
});
export const arrayJsonSchemaPropertyOutput: core.serialization.Schema<
  any,
  ArrayJsonSchemaPropertyOutput
> = core.serialization.lazyObject(() =>
  _arrayJsonSchemaPropertyOutput.extend(
    core.serialization.object({
      items: core.serialization.lazy(() => arrayJsonSchemaPropertyOutputItems).optional(),
    }),
  ),
);
export const arrayJsonSchemaPropertyOutputResponse = arrayJsonSchemaPropertyOutput;
export const arrayJsonSchemaPropertyOutputRequest = arrayJsonSchemaPropertyOutput;
