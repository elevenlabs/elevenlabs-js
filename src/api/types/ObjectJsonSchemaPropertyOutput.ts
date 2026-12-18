import * as core from '../../core';
import {
  ObjectJsonSchemaPropertyOutputType,
  objectJsonSchemaPropertyOutputType,
} from './ObjectJsonSchemaPropertyOutputType';
import { RequiredConstraints, requiredConstraints } from './RequiredConstraints';
import {
  ObjectJsonSchemaPropertyOutputAdditionalProperties,
  objectJsonSchemaPropertyOutputAdditionalProperties,
} from './ObjectJsonSchemaPropertyOutputAdditionalProperties';
import {
  ObjectJsonSchemaPropertyOutputPropertiesValue,
  objectJsonSchemaPropertyOutputPropertiesValue,
} from './ObjectJsonSchemaPropertyOutputPropertiesValue';

export interface ObjectJsonSchemaPropertyOutput {
  description?: string;
  /** When set, the entire parameter is populated from this dynamic variable at runtime. Mutually exclusive with description (LLM-provided value), constant_value, and is_omitted. */
  dynamicVariable?: string;
  /** When set, the entire object uses this constant JSON value at runtime. Mutually exclusive with description (LLM-provided object), dynamic_variable, and is_omitted. */
  constantValue?: Record<string, unknown>;
  /** If true, this parameter will be completely omitted from the request. Only valid for optional parameters. Mutually exclusive with description, dynamic_variable, and constant_value. */
  isOmitted?: boolean;
  type?: ObjectJsonSchemaPropertyOutputType;
  required?: string[];
  properties?: Record<string, ObjectJsonSchemaPropertyOutputPropertiesValue>;
  requiredConstraints?: RequiredConstraints;
  /** Makes the object a map: the LLM may add keys beyond `properties`, and each of their values follows this schema, which the LLM must fill. Only for an LLM-provided nested object; ignored on a tool's top-level schema. */
  additionalProperties?: ObjectJsonSchemaPropertyOutputAdditionalProperties;
}
const _objectJsonSchemaPropertyOutput = core.serialization.object({
  description: core.serialization.string().optional(),
  dynamicVariable: core.serialization.property(
    'dynamic_variable',
    core.serialization.string().optional(),
  ),
  constantValue: core.serialization.property(
    'constant_value',
    core.serialization.record(core.serialization.string(), core.serialization.unknown()).optional(),
  ),
  isOmitted: core.serialization.property('is_omitted', core.serialization.boolean().optional()),
  type: core.serialization.lazy(() => objectJsonSchemaPropertyOutputType).optional(),
  required: core.serialization.list(core.serialization.string()).optional(),
  properties: core.serialization
    .record(
      core.serialization.string(),
      core.serialization.lazy(() => objectJsonSchemaPropertyOutputPropertiesValue),
    )
    .optional(),
  requiredConstraints: core.serialization.property(
    'required_constraints',
    core.serialization.lazy(() => requiredConstraints).optional(),
  ),
});
export const objectJsonSchemaPropertyOutput: core.serialization.Schema<
  any,
  ObjectJsonSchemaPropertyOutput
> = core.serialization.lazyObject(() =>
  _objectJsonSchemaPropertyOutput.extend(
    core.serialization.object({
      additionalProperties: core.serialization.property(
        'additional_properties',
        core.serialization
          .lazy(() => objectJsonSchemaPropertyOutputAdditionalProperties)
          .optional(),
      ),
    }),
  ),
);
export const objectJsonSchemaPropertyOutputResponse = objectJsonSchemaPropertyOutput;
export const objectJsonSchemaPropertyOutputRequest = objectJsonSchemaPropertyOutput;
