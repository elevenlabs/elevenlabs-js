import * as core from '../../core';

export interface EraseUserMemoryResponseModel {
  /** The agent remembers nothing about the user from before this time. */
  erasedAtUnixSecs: number;
  /** Whether the agent's memory is off for this user in future conversations. */
  optedOut: boolean;
}
/**
 * zurg schema for the EraseUserMemoryResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const eraseUserMemoryResponseModel: core.serialization.Schema<
  any,
  EraseUserMemoryResponseModel
> = core.serialization.object({
  erasedAtUnixSecs: core.serialization.property('erased_at_unix_secs', core.serialization.number()),
  optedOut: core.serialization.property('opted_out', core.serialization.boolean()),
});
export const eraseUserMemoryResponseModelResponse = eraseUserMemoryResponseModel;
export const eraseUserMemoryResponseModelRequest = eraseUserMemoryResponseModel;
