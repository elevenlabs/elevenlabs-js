import * as core from '../../core';

export interface AstStringNodeInput {
  /** Value of this literal. */
  value: string;
}
/**
 * zurg schema for the AstStringNodeInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const astStringNodeInput: core.serialization.Schema<any, AstStringNodeInput> =
  core.serialization.object({
    value: core.serialization.string(),
  });
export const astStringNodeInputResponse = astStringNodeInput;
export const astStringNodeInputRequest = astStringNodeInput;
