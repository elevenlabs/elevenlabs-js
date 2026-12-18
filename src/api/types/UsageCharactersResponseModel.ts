import * as core from '../../core';

export interface UsageCharactersResponseModel {
  /** The time axis with unix timestamps for each day. */
  time: number[];
  /** The usage of each breakdown type along the time axis. */
  usage: Record<string, number[]>;
}
/**
 * zurg schema for the UsageCharactersResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const usageCharactersResponseModel: core.serialization.Schema<
  any,
  UsageCharactersResponseModel
> = core.serialization.object({
  time: core.serialization.list(core.serialization.number()),
  usage: core.serialization.record(
    core.serialization.string(),
    core.serialization.list(core.serialization.number()),
  ),
});
export const usageCharactersResponseModelResponse = usageCharactersResponseModel;
export const usageCharactersResponseModelRequest = usageCharactersResponseModel;
