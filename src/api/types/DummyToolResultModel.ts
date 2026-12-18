import * as core from '../../core';

export type DummyToolResultModel = {};
/**
 * zurg schema for the DummyToolResultModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dummyToolResultModel: core.serialization.Schema<any, DummyToolResultModel> =
  core.serialization.object({});
export const dummyToolResultModelResponse = dummyToolResultModel;
export const dummyToolResultModelRequest = dummyToolResultModel;
