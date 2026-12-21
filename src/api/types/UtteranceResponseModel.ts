import * as core from '../../core';

export interface UtteranceResponseModel {
  /** The start time of the utterance in seconds. */
  start: number;
  /** The end time of the utterance in seconds. */
  end: number;
}
/**
 * zurg schema for the UtteranceResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const utteranceResponseModel: core.serialization.Schema<any, UtteranceResponseModel> =
  core.serialization.object({
    start: core.serialization.number(),
    end: core.serialization.number(),
  });
export const utteranceResponseModelResponse = utteranceResponseModel;
export const utteranceResponseModelRequest = utteranceResponseModel;
