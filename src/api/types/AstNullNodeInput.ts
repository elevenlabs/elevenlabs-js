import * as core from '../../core';

export type AstNullNodeInput = {};
/**
 * zurg schema for the AstNullNodeInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const astNullNodeInput: core.serialization.Schema<any, AstNullNodeInput> =
  core.serialization.object({});
export const astNullNodeInputResponse = astNullNodeInput;
export const astNullNodeInputRequest = astNullNodeInput;
