import * as core from '../../../../../../../../core';

export interface CreateConversationTagRequestModel {
  /** Display title of the tag. */
  title: string;
  /** Optional free-text description. */
  description?: string;
}
/**
 * zurg schema for the CreateConversationTagRequestModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const createConversationTagRequestModel: core.serialization.Schema<
  any,
  CreateConversationTagRequestModel
> = core.serialization.object({
  title: core.serialization.string(),
  description: core.serialization.string().optional(),
});
export const createConversationTagRequestModelResponse = createConversationTagRequestModel;
export const createConversationTagRequestModelRequest = createConversationTagRequestModel;
