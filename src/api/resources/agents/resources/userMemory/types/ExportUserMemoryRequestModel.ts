import * as core from '../../../../../../core';

export interface ExportUserMemoryRequestModel {
  /** ID of the end user whose memory the agent is to export. Find it from the `user_id` your conversation initiation data sent with Find Agents User By Identity. */
  userId: string;
}
/**
 * zurg schema for the ExportUserMemoryRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const exportUserMemoryRequestModel: core.serialization.Schema<
  any,
  ExportUserMemoryRequestModel
> = core.serialization.object({
  userId: core.serialization.property('user_id', core.serialization.string()),
});
export const exportUserMemoryRequestModelResponse = exportUserMemoryRequestModel;
export const exportUserMemoryRequestModelRequest = exportUserMemoryRequestModel;
