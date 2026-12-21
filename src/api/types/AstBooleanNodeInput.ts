import * as core from '../../core';

export interface AstBooleanNodeInput {
  /** Value of this literal. */
  value: boolean;
}
/**
 * zurg schema for the AstBooleanNodeInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const astBooleanNodeInput: core.serialization.Schema<any, AstBooleanNodeInput> =
  core.serialization.object({
    value: core.serialization.boolean(),
  });
export const astBooleanNodeInputResponse = astBooleanNodeInput;
export const astBooleanNodeInputRequest = astBooleanNodeInput;
