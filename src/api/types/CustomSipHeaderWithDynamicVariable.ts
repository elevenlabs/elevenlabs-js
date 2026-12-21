import * as core from '../../core';
import {
  CustomSipHeaderWithDynamicVariableType,
  customSipHeaderWithDynamicVariableType,
} from './CustomSipHeaderWithDynamicVariableType';

/**
 * Custom SIP header for phone transfers with a dynamic variable reference.
The value is a variable name that will be resolved at runtime.
Value is not validated here since it will be substituted with actual value later.
 */
export interface CustomSipHeaderWithDynamicVariable {
  /** The dynamic variable name to resolve */
  value: string;
  type: 'dynamic';
  /** The SIP header name (e.g., 'X-Customer-ID') */
  key: string;
}
/**
 * zurg schema for the CustomSipHeaderWithDynamicVariable model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const customSipHeaderWithDynamicVariable: core.serialization.Schema<
  any,
  CustomSipHeaderWithDynamicVariable
> = core.serialization.object({
  value: core.serialization.string(),
  key: core.serialization.string(),
}) as unknown as core.serialization.Schema<any, CustomSipHeaderWithDynamicVariable>;
export const customSipHeaderWithDynamicVariableResponse = customSipHeaderWithDynamicVariable;
export const customSipHeaderWithDynamicVariableRequest = customSipHeaderWithDynamicVariable;
