import * as core from '../../../../../../core';

export interface EraseUserMemoryRequestModel {
  /** ID of the end user whose memory the agent is to erase. Find it from the `user_id` your conversation initiation data sent with Find Agents User By Identity. */
  userId: string;
  /** True turns the agent's memory off for this user in future conversations, false turns it back on. Left out, the user's current setting is kept. */
  optOut?: boolean;
}
/**
 * zurg schema for the EraseUserMemoryRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const eraseUserMemoryRequestModel: core.serialization.Schema<
  any,
  EraseUserMemoryRequestModel
> = core.serialization.object({
  userId: core.serialization.property('user_id', core.serialization.string()),
  optOut: core.serialization.property('opt_out', core.serialization.boolean().optional()),
});
export const eraseUserMemoryRequestModelResponse = eraseUserMemoryRequestModel;
export const eraseUserMemoryRequestModelRequest = eraseUserMemoryRequestModel;
