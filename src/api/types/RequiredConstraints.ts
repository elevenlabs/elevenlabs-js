import * as core from '../../core';
import { RequiredConstraint, requiredConstraint } from './RequiredConstraint';

/**
 * Wrapper for anyOf/allOf composition constraints scoped to required fields.
 */
export interface RequiredConstraints {
  anyOf?: RequiredConstraint[];
  allOf?: RequiredConstraint[];
}
/**
 * zurg schema for the RequiredConstraints model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const requiredConstraints: core.serialization.Schema<any, RequiredConstraints> =
  core.serialization.object({
    anyOf: core.serialization.property(
      'any_of',
      core.serialization.list(core.serialization.lazy(() => requiredConstraint)).optional(),
    ),
    allOf: core.serialization.property(
      'all_of',
      core.serialization.list(core.serialization.lazy(() => requiredConstraint)).optional(),
    ),
  });
export const requiredConstraintsResponse = requiredConstraints;
export const requiredConstraintsRequest = requiredConstraints;
