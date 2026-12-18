import * as core from '../../core';
import {
  ConstantSchemaOverrideConstantValue,
  constantSchemaOverrideConstantValue,
} from './ConstantSchemaOverrideConstantValue';

export interface ConstantSchemaOverride {
  /** The constant value to use */
  constantValue?: ConstantSchemaOverrideConstantValue;
}
/**
 * zurg schema for the ConstantSchemaOverride model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const constantSchemaOverride: core.serialization.Schema<any, ConstantSchemaOverride> =
  core.serialization.object({
    constantValue: core.serialization.property(
      'constant_value',
      core.serialization.lazy(() => constantSchemaOverrideConstantValue).optional(),
    ),
  });
export const constantSchemaOverrideResponse = constantSchemaOverride;
export const constantSchemaOverrideRequest = constantSchemaOverride;
