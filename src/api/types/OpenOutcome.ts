import * as core from '../../core';

export type OpenOutcome = {};
/**
 * zurg schema for the OpenOutcome model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const openOutcome: core.serialization.Schema<any, OpenOutcome> = core.serialization.object(
  {},
);
export const openOutcomeResponse = openOutcome;
export const openOutcomeRequest = openOutcome;
