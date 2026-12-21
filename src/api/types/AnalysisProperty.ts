import * as core from '../../core';
import { AnalysisPropertyType, analysisPropertyType } from './AnalysisPropertyType';
import { AllowedValues, allowedValues } from './AllowedValues';
import {
  AnalysisPropertyConstantValue,
  analysisPropertyConstantValue,
} from './AnalysisPropertyConstantValue';
import { Llm, llm } from './Llm';

/**
 * Data collection property with optional per-item LLM override for post-call analysis.

TODO: migrate to composition (value_schema: LiteralJsonSchemaProperty + llm) instead of
inheritance, so this generalizes cleanly to object/array schemas in the future.
 */
export interface AnalysisProperty {
  type: AnalysisPropertyType;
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
  constantValue?: AnalysisPropertyConstantValue;
  /** If true, this parameter will be completely omitted from the request. Only valid for optional parameters. Mutually exclusive with description, dynamic_variable, is_system_provided, and constant_value. */
  isOmitted?: boolean;
  /** The name of this data collection item. */
  name?: string;
  /** LLM model to use for this analysis item. If not set, uses agent's analysis_llm default. */
  llm?: Llm;
}
/**
 * zurg schema for the AnalysisProperty model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const analysisProperty: core.serialization.Schema<any, AnalysisProperty> =
  core.serialization.object({
    type: core.serialization.lazy(() => analysisPropertyType),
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
      core.serialization.lazy(() => analysisPropertyConstantValue).optional(),
    ),
    isOmitted: core.serialization.property('is_omitted', core.serialization.boolean().optional()),
    name: core.serialization.string().optional(),
    llm: core.serialization.lazy(() => llm).optional(),
  });
export const analysisPropertyResponse = analysisProperty;
export const analysisPropertyRequest = analysisProperty;
