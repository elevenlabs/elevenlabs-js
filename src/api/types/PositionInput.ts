import * as core from '../../core';

export interface PositionInput {
  x?: number;
  y?: number;
}
/**
 * zurg schema for the PositionInput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const positionInput: core.serialization.Schema<any, PositionInput> =
  core.serialization.object({
    x: core.serialization.number().optional(),
    y: core.serialization.number().optional(),
  });
export const positionInputResponse = positionInput;
export const positionInputRequest = positionInput;
