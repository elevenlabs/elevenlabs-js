import * as core from '../../core';
import {
  ObjectJsonSchemaPropertyInputPropertyKind,
  objectJsonSchemaPropertyInputPropertyKind,
} from './ObjectJsonSchemaPropertyInputPropertyKind';
import {
  ObjectJsonSchemaPropertyInputType,
  objectJsonSchemaPropertyInputType,
} from './ObjectJsonSchemaPropertyInputType';
import { RequiredConstraints, requiredConstraints } from './RequiredConstraints';
import {
  ObjectJsonSchemaPropertyInputAdditionalProperties,
  objectJsonSchemaPropertyInputAdditionalProperties,
} from './ObjectJsonSchemaPropertyInputAdditionalProperties';
import {
  ObjectJsonSchemaPropertyInputPropertiesValue,
  objectJsonSchemaPropertyInputPropertiesValue,
} from './ObjectJsonSchemaPropertyInputPropertiesValue';

export interface ObjectJsonSchemaPropertyInput {
  propertyKind?: ObjectJsonSchemaPropertyInputPropertyKind;
  description?: string;
  /** When set, the entire parameter is populated from this dynamic variable at runtime. Mutually exclusive with description (LLM-provided value), constant_value, and is_omitted. */
  dynamicVariable?: string;
  /** When set, the entire object uses this constant JSON value at runtime. Mutually exclusive with description (LLM-provided object), dynamic_variable, and is_omitted. */
  constantValue?: Record<string, unknown>;
  /** If true, this parameter will be completely omitted from the request. Only valid for optional parameters. Mutually exclusive with description, dynamic_variable, and constant_value. */
  isOmitted?: boolean;
  type?: ObjectJsonSchemaPropertyInputType;
  required?: string[];
  properties?: Record<string, ObjectJsonSchemaPropertyInputPropertiesValue>;
  requiredConstraints?: RequiredConstraints;
  /** Makes the object a map: the LLM may add keys beyond `properties`, and each of their values follows this schema, which the LLM must fill. Only for an LLM-provided nested object; ignored on a tool's top-level schema. */
  additionalProperties?: ObjectJsonSchemaPropertyInputAdditionalProperties;
}
const _objectJsonSchemaPropertyInput = core.serialization.object({
  propertyKind: core.serialization.property(
    'property_kind',
    core.serialization.lazy(() => objectJsonSchemaPropertyInputPropertyKind).optional(),
  ),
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
  type: core.serialization.lazy(() => objectJsonSchemaPropertyInputType).optional(),
  required: core.serialization.list(core.serialization.string()).optional(),
  properties: core.serialization
    .record(
      core.serialization.string(),
      core.serialization.lazy(() => objectJsonSchemaPropertyInputPropertiesValue),
    )
    .optional(),
  requiredConstraints: core.serialization.property(
    'required_constraints',
    core.serialization.lazy(() => requiredConstraints).optional(),
  ),
});
export const objectJsonSchemaPropertyInput: core.serialization.Schema<
  any,
  ObjectJsonSchemaPropertyInput
> = core.serialization.lazyObject(() =>
  _objectJsonSchemaPropertyInput.extend(
    core.serialization.object({
      additionalProperties: core.serialization.property(
        'additional_properties',
        core.serialization.lazy(() => objectJsonSchemaPropertyInputAdditionalProperties).optional(),
      ),
    }),
  ),
);
export const objectJsonSchemaPropertyInputResponse = objectJsonSchemaPropertyInput;
export const objectJsonSchemaPropertyInputRequest = objectJsonSchemaPropertyInput;
