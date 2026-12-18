import * as core from '../../core';

/**
 * A set of fields that must all be present to satisfy this constraint.
 */
export interface RequiredConstraint {
  required: string[];
}
/**
 * zurg schema for the RequiredConstraint model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const requiredConstraint: core.serialization.Schema<any, RequiredConstraint> =
  core.serialization.object({
    required: core.serialization.list(core.serialization.string()),
  });
export const requiredConstraintResponse = requiredConstraint;
export const requiredConstraintRequest = requiredConstraint;
