import * as core from '../../core';

export interface PositionOutput {
  x: number;
  y: number;
}
/**
 * zurg schema for the PositionOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const positionOutput: core.serialization.Schema<any, PositionOutput> =
  core.serialization.object({
    x: core.serialization.number(),
    y: core.serialization.number(),
  });
export const positionOutputResponse = positionOutput;
export const positionOutputRequest = positionOutput;
