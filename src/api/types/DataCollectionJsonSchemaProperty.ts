import * as core from '../../core';
import {
  DataCollectionJsonSchemaPropertyType,
  dataCollectionJsonSchemaPropertyType,
} from './DataCollectionJsonSchemaPropertyType';
import { AllowedValues, allowedValues } from './AllowedValues';
import {
  DataCollectionJsonSchemaPropertyConstantValue,
  dataCollectionJsonSchemaPropertyConstantValue,
} from './DataCollectionJsonSchemaPropertyConstantValue';

/**
 * Schema property for literal JSON types. IMPORTANT: Only ONE of the following fields can be set: description (LLM provides value), dynamic_variable (value from variable), is_system_provided (system provides value), constant_value (fixed value), or is_omitted (parameter is omitted). These are mutually exclusive.
 */
export interface DataCollectionJsonSchemaProperty {
  type: DataCollectionJsonSchemaPropertyType;
  /** The description of the property. When set, the LLM will provide the value based on this description. Mutually exclusive with dynamic_variable, is_system_provided, constant_value, and is_omitted. */
  description?: string;
  /** List of allowed string values for string type parameters */
  enum?: string[];
  /** If true, the value will be populated by the system at runtime. Used by API Integration Webhook tools for templating. Mutually exclusive with description, dynamic_variable, constant_value, and is_omitted. */
  isSystemProvided?: boolean;
  /** The name of the dynamic variable to use for this property's value. Mutually exclusive with description, is_system_provided, constant_value, and is_omitted. */
  dynamicVariable?: string;
  /** Server-side rejection guard for an LLM-provided value: the runtime rejects any value outside the permitted set this object names, and the set is not advertised to the LLM as an enum. Only supported when the value source is `description`; combining it with dynamic_variable, is_system_provided, constant_value, or is_omitted is rejected. */
  allowedValues?: AllowedValues;
  /** DEPRECATED: use `allowed_values` instead. When set, the LLM provides the value but the runtime rejects any value not held by this dynamic variable (a single value, or a JSON array such as ["ws_alpha", "ws_beta"]). Use to let the LLM pick from a server-verified set (e.g. the IDs the current user is allowed to access). Requires description; mutually exclusive with dynamic_variable, is_system_provided, constant_value, and is_omitted. */
  allowedValuesDynamicVariable?: string;
  /** A constant value to use for this property. Mutually exclusive with description, dynamic_variable, is_system_provided, and is_omitted. */
  constantValue?: DataCollectionJsonSchemaPropertyConstantValue;
  /** If true, this parameter will be completely omitted from the request. Only valid for optional parameters. Mutually exclusive with description, dynamic_variable, is_system_provided, and constant_value. */
  isOmitted?: boolean;
}
/**
 * zurg schema for the DataCollectionJsonSchemaProperty model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dataCollectionJsonSchemaProperty: core.serialization.Schema<
  any,
  DataCollectionJsonSchemaProperty
> = core.serialization.object({
  type: core.serialization.lazy(() => dataCollectionJsonSchemaPropertyType),
  description: core.serialization.string().optional(),
  enum: core.serialization.list(core.serialization.string()).optional(),
  isSystemProvided: core.serialization.property(
    'is_system_provided',
    core.serialization.boolean().optional(),
  ),
  dynamicVariable: core.serialization.property(
    'dynamic_variable',
    core.serialization.string().optional(),
  ),
  allowedValues: core.serialization.property(
    'allowed_values',
    core.serialization.lazy(() => allowedValues).optional(),
  ),
  allowedValuesDynamicVariable: core.serialization.property(
    'allowed_values_dynamic_variable',
    core.serialization.string().optional(),
  ),
  constantValue: core.serialization.property(
    'constant_value',
    core.serialization.lazy(() => dataCollectionJsonSchemaPropertyConstantValue).optional(),
  ),
  isOmitted: core.serialization.property('is_omitted', core.serialization.boolean().optional()),
});
export const dataCollectionJsonSchemaPropertyResponse = dataCollectionJsonSchemaProperty;
export const dataCollectionJsonSchemaPropertyRequest = dataCollectionJsonSchemaProperty;
