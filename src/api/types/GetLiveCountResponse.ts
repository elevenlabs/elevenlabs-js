import * as core from '../../core';

export interface GetLiveCountResponse {
  /** The number of active ongoing conversations. */
  count: number;
}
/**
 * zurg schema for the GetLiveCountResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getLiveCountResponse: core.serialization.Schema<any, GetLiveCountResponse> =
  core.serialization.object({
    count: core.serialization.number(),
  });
export const getLiveCountResponseResponse = getLiveCountResponse;
export const getLiveCountResponseRequest = getLiveCountResponse;
